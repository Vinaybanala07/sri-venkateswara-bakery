
package com.svb.bakery.repository;

import com.svb.bakery.entity.OrderItem;
import com.svb.bakery.entity.Order;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {

    List<OrderItem> findByOrder(Order order);

}
