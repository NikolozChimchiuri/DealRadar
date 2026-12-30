package com.dealradar.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record UpdatePriceRequest(
        @NotNull @DecimalMin("0.01") BigDecimal newPrice,
        BigDecimal originalPrice
) {}