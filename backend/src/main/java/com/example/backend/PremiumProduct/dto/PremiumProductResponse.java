
package com.example.backend.PremiumProduct.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public record PremiumProductResponse(
        Long id,
        String name,
        BigDecimal price,
        String description,
        BigDecimal rating,
        String category,
        String imageUrl,
        LocalDateTime createdAt
) {}
