
package com.svb.bakery.service;

import com.svb.bakery.dto.CreateOrderRequest;
import com.svb.bakery.dto.OrderItemRequest;
import com.svb.bakery.dto.OrderItemResponse;
import com.svb.bakery.dto.OrderResponse;

import com.svb.bakery.entity.Order;
import com.svb.bakery.entity.OrderItem;
import com.svb.bakery.entity.OrderStatus;
import com.svb.bakery.entity.Product;
import com.svb.bakery.entity.User;

import com.svb.bakery.repository.OrderItemRepository;
import com.svb.bakery.repository.OrderRepository;
import com.svb.bakery.repository.ProductRepository;
import com.svb.bakery.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final OrderItemRepository orderItemRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public OrderService(
            OrderRepository orderRepository,
            OrderItemRepository orderItemRepository,
            ProductRepository productRepository,
            UserRepository userRepository) {

        this.orderRepository = orderRepository;
        this.orderItemRepository = orderItemRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
    }

    // PLACE ORDER
    @Transactional
    public OrderResponse placeOrder(
            String email,
            CreateOrderRequest request) {

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Customer not found."));

        if (request == null || request.getItems() == null
                || request.getItems().isEmpty()) {
            throw new IllegalArgumentException(
                    "Order items cannot be empty.");
        }

        validateAddress(request);

        Order order = new Order();
        order.setCustomer(customer);
        order.setCustomerName(request.getCustomerName());
        order.setPhone(request.getPhone());
        order.setHouseNumber(request.getHouseNumber());
        order.setStreet(request.getStreet());
        order.setCity(request.getCity());
        order.setState(request.getState());
        order.setPincode(request.getPincode());
        order.setStatus(OrderStatus.PLACED);

        BigDecimal totalAmount = BigDecimal.ZERO;

        List<OrderItem> orderItems = new ArrayList<>();

        for (OrderItemRequest itemRequest : request.getItems()) {

            if (itemRequest == null
                    || itemRequest.getProductId() == null
                    || itemRequest.getQuantity() == null
                    || itemRequest.getQuantity() <= 0) {

                throw new IllegalArgumentException(
                        "Invalid product or quantity.");
            }

            Product product = productRepository
                    .findById(itemRequest.getProductId())
                    .orElseThrow(() ->
                            new IllegalArgumentException(
                                    "Product not found: "
                                            + itemRequest.getProductId()));

            int quantity = itemRequest.getQuantity();

            if (!product.isAvailable()) {
                throw new IllegalArgumentException(
                        product.getName() + " is unavailable.");
            }

            if (product.getStockQuantity() < quantity) {
                throw new IllegalArgumentException(
                        "Insufficient stock for " + product.getName());
            }

            BigDecimal unitPrice = product.getPrice();

            BigDecimal subtotal = unitPrice.multiply(
                    BigDecimal.valueOf(quantity));

            totalAmount = totalAmount.add(subtotal);

            OrderItem orderItem = new OrderItem();

            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setProductName(product.getName());
            orderItem.setQuantity(quantity);
            orderItem.setUnitPrice(unitPrice);
            orderItem.setSubtotal(subtotal);

            orderItems.add(orderItem);

            product.setStockQuantity(
                    product.getStockQuantity() - quantity);

            if (product.getStockQuantity() == 0) {
                product.setAvailable(false);
            }
        }

        order.setTotalAmount(totalAmount);

        Order savedOrder = orderRepository.save(order);

        orderItemRepository.saveAll(orderItems);

        return buildOrderResponse(savedOrder, orderItems);
    }

    // VALIDATE DELIVERY ADDRESS
    private void validateAddress(CreateOrderRequest request) {

        if (isBlank(request.getCustomerName())
                || isBlank(request.getPhone())
                || isBlank(request.getHouseNumber())
                || isBlank(request.getStreet())
                || isBlank(request.getCity())
                || isBlank(request.getState())
                || isBlank(request.getPincode())) {

            throw new IllegalArgumentException(
                    "All delivery address fields are required.");
        }

        if (!request.getPhone().matches("\\d{10}")) {
            throw new IllegalArgumentException(
                    "Enter a valid 10-digit phone number.");
        }

        if (!request.getPincode().matches("\\d{6}")) {
            throw new IllegalArgumentException(
                    "Enter a valid 6-digit pincode.");
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank();
    }

    // ADMIN: GET ALL ORDERS
    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders() {

        List<Order> orders = orderRepository.findAll();

        List<OrderResponse> responses = new ArrayList<>();

        for (Order order : orders) {

            List<OrderItem> orderItems =
                    orderItemRepository.findByOrder(order);

            OrderResponse response =
                    buildOrderResponse(order, orderItems);

            responses.add(response);
        }

        return responses;
    }

    // ADMIN: UPDATE ORDER STATUS
    @Transactional
    public OrderResponse updateOrderStatus(
            Long orderId,
            OrderStatus newStatus) {

        Order order = orderRepository.findById(orderId)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found."));

        if (newStatus == null) {
            throw new IllegalArgumentException(
                    "Order status is required.");
        }

        if (order.getStatus() == OrderStatus.CANCELLED
                || order.getStatus() == OrderStatus.DELIVERED) {

            throw new IllegalArgumentException(
                    "This order status cannot be changed.");
        }

        if (newStatus == OrderStatus.PLACED
                || newStatus == OrderStatus.CANCELLED) {

            throw new IllegalArgumentException(
                    "Invalid status update by admin.");
        }

        // Validate order status transition
        boolean validTransition =
                (order.getStatus() == OrderStatus.PLACED
                        && newStatus == OrderStatus.CONFIRMED)
                || (order.getStatus() == OrderStatus.CONFIRMED
                        && newStatus == OrderStatus.PREPARING)
                || (order.getStatus() == OrderStatus.PREPARING
                        && newStatus == OrderStatus.OUT_FOR_DELIVERY)
                || (order.getStatus() == OrderStatus.OUT_FOR_DELIVERY
                        && newStatus == OrderStatus.DELIVERED);

        if (!validTransition) {
            throw new IllegalArgumentException(
                    "Invalid order status transition.");
        }

        order.setStatus(newStatus);

        List<OrderItem> orderItems =
                orderItemRepository.findByOrder(order);

        return buildOrderResponse(order, orderItems);
    }

    // GET ORDER BY ID
    @Transactional(readOnly = true)
    public OrderResponse getOrderById(String email, Long orderId) {

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Customer not found."));

        Order order = orderRepository
                .findByIdAndCustomer(orderId, customer)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found."));

        List<OrderItem> orderItems =
                orderItemRepository.findByOrder(order);

        return buildOrderResponse(order, orderItems);
    }

    // GET LOGGED-IN CUSTOMER'S ORDER HISTORY
    @Transactional(readOnly = true)
    public List<OrderResponse> getMyOrders(String email) {

        User customer = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Customer not found."));

        List<Order> orders =
                orderRepository.findByCustomerOrderByCreatedAtDesc(customer);

        List<OrderResponse> responses = new ArrayList<>();

        for (Order order : orders) {

            List<OrderItem> orderItems =
                    orderItemRepository.findByOrder(order);

            OrderResponse response =
                    buildOrderResponse(order, orderItems);

            responses.add(response);
        }

        return responses;
    }

    // CANCEL ORDER
    @Transactional
    public OrderResponse cancelOrder(String email, Long orderId) {

        // 1. Find customer
        User customer = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Customer not found."));

        // 2. Find order belonging to this customer
        Order order = orderRepository
                .findByIdAndCustomer(orderId, customer)
                .orElseThrow(() ->
                        new IllegalArgumentException("Order not found."));

        // 3. Check whether order can be cancelled
        if (order.getStatus() != OrderStatus.PLACED
                && order.getStatus() != OrderStatus.CONFIRMED) {

            throw new IllegalArgumentException(
                    "This order cannot be cancelled.");
        }

        // 4. Get order items
        List<OrderItem> orderItems =
                orderItemRepository.findByOrder(order);

        // 5. Restore product stock
        for (OrderItem item : orderItems) {

            Product product = item.getProduct();

            int restoredStock =
                    product.getStockQuantity() + item.getQuantity();

            product.setStockQuantity(restoredStock);
            product.setAvailable(true);
        }

        // 6. Update order status
        order.setStatus(OrderStatus.CANCELLED);

        // 7. Return updated order
        return buildOrderResponse(order, orderItems);
    }

    // CONVERT ORDER ENTITY TO RESPONSE DTO
    private OrderResponse buildOrderResponse(
            Order order,
            List<OrderItem> orderItems) {

        List<OrderItemResponse> itemResponses = new ArrayList<>();

        for (OrderItem item : orderItems) {

            OrderItemResponse response = new OrderItemResponse();

            response.setProductId(item.getProduct().getId());
            response.setProductName(item.getProductName());
            response.setQuantity(item.getQuantity());
            response.setUnitPrice(item.getUnitPrice());
            response.setSubtotal(item.getSubtotal());

            itemResponses.add(response);
        }

        OrderResponse response = new OrderResponse();

        response.setOrderId(order.getId());
        response.setCustomerName(order.getCustomerName());
        response.setTotalAmount(order.getTotalAmount());
        response.setStatus(order.getStatus());
        response.setCreatedAt(order.getCreatedAt());
        response.setItems(itemResponses);

        return response;
    }
}
