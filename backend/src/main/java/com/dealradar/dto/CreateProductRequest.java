package com.dealradar.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record CreateProductRequest(
        @NotBlank String name,
        @NotBlank String url,
        @NotBlank String storeName,
        String imageUrl,
        @NotNull @DecimalMin("0.01") BigDecimal currentPrice,
        BigDecimal originalPrice
) {}