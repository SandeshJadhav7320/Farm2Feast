
package com.example.backend.categories.repository;

import com.example.backend.categories.entity.SubCategory;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SubCategoryRepository
        extends JpaRepository<SubCategory, Long> {

    boolean existsByCategoryIdAndNameIgnoreCase(
            Long categoryId,
            String name
    );

    List<SubCategory> findByCategoryIdOrderByNameAsc(
            Long categoryId
    );
}
