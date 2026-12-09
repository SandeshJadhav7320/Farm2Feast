
package com.example.backend.categories.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Positive;

public class SubCategoryRequest {

    @NotBlank(message = "Subcategory name is required")
    @Size(min = 2, max = 100)
    private String name;

    @NotNull(message = "Main category ID is required")
    @Positive(message = "Invalid category ID")
    private Long categoryId;

    public SubCategoryRequest() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }
}
