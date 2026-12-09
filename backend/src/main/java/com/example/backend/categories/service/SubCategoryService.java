
package com.example.backend.categories.service;

import com.example.backend.categories.dto.SubCategoryRequest;
import com.example.backend.categories.dto.SubCategoryResponse;

import com.example.backend.categories.entity.Category;
import com.example.backend.categories.entity.SubCategory;

import com.example.backend.categories.repository.CategoryRepository;
import com.example.backend.categories.repository.SubCategoryRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class SubCategoryService {

    private final SubCategoryRepository subCategoryRepository;
    private final CategoryRepository categoryRepository;

    public SubCategoryService(
            SubCategoryRepository subCategoryRepository,
            CategoryRepository categoryRepository) {

        this.subCategoryRepository = subCategoryRepository;
        this.categoryRepository = categoryRepository;
    }

    // Admin adds a subcategory
    public SubCategoryResponse addSubCategory(
            SubCategoryRequest request) {

        String subCategoryName = request.getName().trim();

        Category category = categoryRepository
                .findById(request.getCategoryId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Main category not found"
                ));

        if (subCategoryRepository
                .existsByCategoryIdAndNameIgnoreCase(
                        category.getId(),
                        subCategoryName)) {

            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "This subcategory already exists in this category"
            );
        }

        SubCategory subCategory =
                new SubCategory(subCategoryName, category);

        SubCategory saved =
                subCategoryRepository.save(subCategory);

        return mapToResponse(saved);
    }

    // Get subcategories belonging to one main category
    @Transactional(readOnly = true)
    public List<SubCategoryResponse> getSubCategoriesByCategory(
            Long categoryId) {

        if (!categoryRepository.existsById(categoryId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Main category not found"
            );
        }

        return subCategoryRepository
                .findByCategoryIdOrderByNameAsc(categoryId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private SubCategoryResponse mapToResponse(
            SubCategory subCategory) {

        return new SubCategoryResponse(
                subCategory.getId(),
                subCategory.getName(),
                subCategory.getCategory().getId(),
                subCategory.getCategory().getName(),
                subCategory.getCreatedAt()
        );
    }
}
