
package com.svb.bakery.controller;

import com.svb.bakery.dto.CreateOrderRequest;
import com.svb.bakery.dto.OrderResponse;
import com.svb.bakery.service.OrderService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.svb.bakery.dto.OrderStatusUpdateRequest;
import com.svb.bakery.entity.OrderStatus;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    // PLACE ORDER
    @PostMapping
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<OrderResponse> placeOrder(
            @RequestBody CreateOrderRequest request,
            Authentication authentication) {

        String email = authentication.getName();

        OrderResponse response =
                orderService.placeOrder(email, request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // GET MY ORDERS
    @GetMapping("/my-orders")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<List<OrderResponse>> getMyOrders(
            Authentication authentication) {

        String email = authentication.getName();

        List<OrderResponse> orders =
                orderService.getMyOrders(email);

        return ResponseEntity.ok(orders);
    }

    // GET ORDER BY ID
    @GetMapping("/{orderId}")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<OrderResponse> getOrderById(
            @PathVariable Long orderId,
            Authentication authentication) {

        String email = authentication.getName();

        OrderResponse response =
                orderService.getOrderById(email, orderId);

        return ResponseEntity.ok(response);
    }

    // ADMIN: GET ALL ORDERS
    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<OrderResponse>> getAllOrders() {

        List<OrderResponse> orders =
                orderService.getAllOrders();

        return ResponseEntity.ok(orders);
    }
  

    // ADMIN: UPDATE ORDER STATUS
    @PutMapping("/admin/{orderId}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<OrderResponse> updateOrderStatus(
            @PathVariable Long orderId,
            @RequestBody OrderStatusUpdateRequest request) {

        OrderResponse response =
                orderService.updateOrderStatus(
                        orderId,
                        request.getStatus());

        return ResponseEntity.ok(response);
    }


    // CANCEL ORDER
    @PutMapping("/{orderId}/cancel")
    @PreAuthorize("hasRole('CUSTOMER')")
    public ResponseEntity<OrderResponse> cancelOrder(
            @PathVariable Long orderId,
            Authentication authentication) {

        String email = authentication.getName();

        OrderResponse response =
                orderService.cancelOrder(email, orderId);

        return ResponseEntity.ok(response);
    }
}
