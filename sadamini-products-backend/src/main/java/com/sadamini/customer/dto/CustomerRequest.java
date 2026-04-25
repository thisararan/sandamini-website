package com.sadamini.customer.dto;

import jakarta.validation.constraints.NotBlank;

public record CustomerRequest(
        @NotBlank String username,
        @NotBlank String name,
        String email,
        @NotBlank String phone1,
        String phone2,
        @NotBlank String address,
        String status
) {}
