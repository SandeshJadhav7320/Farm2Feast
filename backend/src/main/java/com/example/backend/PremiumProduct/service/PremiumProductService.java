
package com.example.backend.PremiumProduct.service;

import com.example.backend.PremiumProduct.dto.PremiumProductRequest;
import com.example.backend.PremiumProduct.dto.PremiumProductResponse;
import com.example.backend.PremiumProduct.entity.PremiumProduct;
import com.example.backend.PremiumProduct.repository.PremiumProductRepository;
import com.example.backend.Product.service.CloudinaryService;
import com.example.backend.Product.service.CloudinaryUploadResult;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class PremiumProductService {

    private final PremiumProductRepository repository;
    private final CloudinaryService cloudinaryService;

    public PremiumProductService(
            PremiumProductRepository repository,
            CloudinaryService cloudinaryService) {

        this.repository = repository;
        this.cloudinaryService = cloudinaryService;
    }

    public PremiumProductResponse createProduct(
            PremiumProductRequest request) {

        if (request.getImage() == null || request.getImage().isEmpty()) {
            throw new IllegalArgumentException("Product image is required");
        }

        // 1. Upload image to Cloudinary
        CloudinaryUploadResult upload =
                cloudinaryService.uploadImageWithDetails(request.getImage());

        try {
            // 2. Create product entity
            PremiumProduct product = new PremiumProduct();

            product.setName(request.getName());
            product.setPrice(request.getPrice());
            product.setDescription(request.getDescription());
            product.setRating(request.getRating());
            product.setCategory(request.getCategory());
            product.setImageUrl(upload.imageUrl());
            product.setImagePublicId(upload.publicId());

            // 3. Save product in MySQL
            PremiumProduct savedProduct = repository.save(product);

            return mapToResponse(savedProduct);

        } catch (RuntimeException exception) {

            // Clean up uploaded image if database saving fails
            cloudinaryService.deleteImage(upload.publicId());

            throw exception;
        }
    }

    public List<PremiumProductResponse> getAllProducts() {

        return repository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public PremiumProductResponse getProductById(Long id) {

        PremiumProduct product = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Premium product not found: " + id)
                );

        return mapToResponse(product);
    }

    @Transactional
    public void deleteProduct(Long id) {

        PremiumProduct product = repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Premium product not found: " + id)
                );

        // Delete image from Cloudinary
        cloudinaryService.deleteImage(product.getImagePublicId());

        // Delete product from MySQL
        repository.delete(product);
    }

    private PremiumProductResponse mapToResponse(
            PremiumProduct product) {

        return new PremiumProductResponse(
                product.getId(),
                product.getName(),
                product.getPrice(),
                product.getDescription(),
                product.getRating(),
                product.getCategory(),
                product.getImageUrl(),
                product.getCreatedAt()
        );
    }
}
