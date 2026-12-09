
package com.example.backend.Feedback.dto;

import java.time.LocalDateTime;

public record FeedbackResponse(
        Long id,
        String userName,
        String productName,
        String message,
        Integer rating,
        LocalDateTime createdAt,
        boolean showToUsers
) {}
