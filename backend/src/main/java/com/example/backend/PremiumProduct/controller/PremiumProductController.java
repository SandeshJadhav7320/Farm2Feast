
package com.example.backend.PremiumProduct.controller;

import com.example.backend.PremiumProduct.dto.PremiumProductRequest;
import com.example.backend.PremiumProduct.dto.PremiumProductResponse;
import com.example.backend.PremiumProduct.service.PremiumProductService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class PremiumProductController {

    private final PremiumProductService service;

    public PremiumProductController(PremiumProductService service) {
        this.service = service;
    }

    // ADMIN: Add premium product
    @PostMapping(
            value = "/admin/premium-products",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PremiumProductResponse> createProduct(
            @Valid @ModelAttribute PremiumProductRequest request) {

        PremiumProductResponse response =
                service.createProduct(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // PUBLIC: Get all premium products for Home Page
    @GetMapping("/premium-products")
    public ResponseEntity<List<PremiumProductResponse>> getAllProducts() {

        return ResponseEntity.ok(service.getAllProducts());
    }

    // PUBLIC: Get one premium product
    @GetMapping("/premium-products/{id}")
    public ResponseEntity<PremiumProductResponse> getProductById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getProductById(id));
    }

    // ADMIN: Delete premium product
    @DeleteMapping("/admin/premium-products/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteProduct(
            @PathVariable Long id) {

        service.deleteProduct(id);

        return ResponseEntity.ok(
                "Premium product deleted successfully"
        );
    }
}
