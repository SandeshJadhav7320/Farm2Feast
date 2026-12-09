
package com.example.backend.Wholesale.dto;

import java.time.LocalDateTime;

public record WholesaleResponse(
    Long id,
    String businessName,
    String phone,
    String email,
    Integer quantity,
    String status,
    LocalDateTime createdAt
) {}
