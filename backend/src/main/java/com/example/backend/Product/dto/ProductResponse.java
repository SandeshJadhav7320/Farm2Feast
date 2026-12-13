package com.example.backend.Product.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

public class ProductResponse {

    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer quantity;
    private String category;
    private String imageUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String subCategory;
    private Long subCategoryId;

    public ProductResponse(
            Long id,
            String name,
            String description,
            BigDecimal price,
            Integer quantity,
            String category,
            String imageUrl,
            LocalDateTime createdAt,
            LocalDateTime updatedAt,
            String subCategory,
            Long subCategoryId) {

        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.quantity = quantity;
        this.category = category;
        this.imageUrl = imageUrl;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.subCategory=subCategory;
        this.subCategoryId=subCategoryId;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public String getCategory() {
        return category;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    public Long getSubCategoryId() {
        return subCategoryId;
    }

    public String getSubCategory() {
        return subCategory;
    }
}
