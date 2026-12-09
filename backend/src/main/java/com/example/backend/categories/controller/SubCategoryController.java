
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

    public SubCategoryController(SubCategoryService subCategoryService) {
        this.subCategoryService = subCategoryService;
    }

    // Add subcategory
    @PostMapping("/admin/subcategories")
    public ResponseEntity<SubCategoryResponse> addSubCategory(
            @Valid @RequestBody SubCategoryRequest request) {

        SubCategoryResponse response =
                subCategoryService.addSubCategory(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // Get subcategories by main category ID
    @GetMapping("/user/categories/{categoryId}/subcategories")
    public ResponseEntity<List<SubCategoryResponse>> getSubCategories(
            @PathVariable Long categoryId) {

        List<SubCategoryResponse> response =
                subCategoryService.getSubCategoriesByCategory(categoryId);

        return ResponseEntity.ok(response);
    }
}
