
package com.example.backend.PremiumProduct.repository;

import com.example.backend.PremiumProduct.entity.PremiumProduct;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PremiumProductRepository
        extends JpaRepository<PremiumProduct, Long> {

    List<PremiumProduct> findAllByOrderByCreatedAtDesc();
}
