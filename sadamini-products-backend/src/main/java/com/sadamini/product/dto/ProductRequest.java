package com.sadamini.product.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record ProductRequest(
        @NotBlank String name,
        @NotBlank String category,
        @NotBlank String packetSize,
        @Min(0) int quantity,
        @Min(0) double price,
        String description,
        String image
) {}
