
package com.example.backend.categories.dto;

import java.time.LocalDateTime;

public class SubCategoryResponse {

    private Long id;
    private String name;
    private Long categoryId;
    private String categoryName;
    private LocalDateTime createdAt;

    public SubCategoryResponse(
            Long id,
            String name,
            Long categoryId,
            String categoryName,
            LocalDateTime createdAt) {

        this.id = id;
        this.name = name;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
