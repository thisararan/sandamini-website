package com.sadamini.supplier.dto;

import jakarta.validation.constraints.NotBlank;

public record SupplierRequest(
        @NotBlank String name,
        String email,
        String phone,
        String address
) {}
