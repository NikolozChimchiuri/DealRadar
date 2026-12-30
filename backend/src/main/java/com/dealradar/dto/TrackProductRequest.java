package com.dealradar.dto;

import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public record TrackProductRequest(
        @NotNull Long userId,
        @NotNull Long productId,
        BigDecimal targetPrice
) {}