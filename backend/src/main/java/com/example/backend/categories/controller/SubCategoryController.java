
package com.example.backend.categories.controller;

import com.example.backend.categories.dto.SubCategoryRequest;
import com.example.backend.categories.dto.SubCategoryResponse;
import com.example.backend.categories.service.SubCategoryService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class SubCategoryController {

    private final SubCategoryService subCategoryService;

    public SubCategoryController(
            SubCategoryService subCategoryService) {

        this.subCategoryService = subCategoryService;
    }

    // Admin adds a subcategory
    @PostMapping("/admin/subcategories")
    public ResponseEntity<SubCategoryResponse> addSubCategory(
            @Valid @RequestBody SubCategoryRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(subCategoryService.addSubCategory(request));
    }

    // Get subcategories for a selected main category
    @GetMapping("/user/categories/{categoryId}/subcategories")
    public ResponseEntity<List<SubCategoryResponse>> getSubCategories(
            @PathVariable Long categoryId) {

        return ResponseEntity.ok(
                subCategoryService.getSubCategoriesByCategory(categoryId)
        );
    }
}
