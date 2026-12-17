
package com.svb.bakery.dto;

import com.svb.bakery.entity.OrderStatus;

public class OrderStatusUpdateRequest {

    private OrderStatus status;

    public OrderStatus getStatus() {
        return status;
    }

    public void setStatus(OrderStatus status) {
        this.status = status;
    }
}
