package com.sadamini.order.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record OrderRequest(
        String customerId,
        @NotBlank String customerName,
        @NotBlank String customerPhone1,
        @NotBlank String address,
        @NotNull List<OrderItemDto> items,
        String status
) {
    public record OrderItemDto(
            @NotBlank String productId,
            @NotBlank String name,
            int quantity,
            double price,
            String unit
    ) {}
}
