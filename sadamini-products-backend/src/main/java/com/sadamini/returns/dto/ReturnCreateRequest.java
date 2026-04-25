package com.sadamini.returns.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.util.List;

public record ReturnCreateRequest(
        @NotBlank String orderId,
        String customerId,
        String customerName,
        String reason,
        boolean restock,
        @NotNull List<Item> items
) {
    public record Item(
            @NotBlank String productId,
            @NotBlank String name,
            int quantity,
            double price
    ) {}
}
