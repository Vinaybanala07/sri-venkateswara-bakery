
package com.svb.bakery.repository;

import com.svb.bakery.entity.Order;
import com.svb.bakery.entity.User;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Long> {

    // Get all orders of a customer
    List<Order> findByCustomerOrderByCreatedAtDesc(User customer);

    // Get a particular order belonging to a customer
    Optional<Order> findByIdAndCustomer(Long id, User customer);
}
