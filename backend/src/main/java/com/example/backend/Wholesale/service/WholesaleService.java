
package com.example.backend.Wholesale.service;

import com.example.backend.Wholesale.dto.WholesaleRequest;
import com.example.backend.Wholesale.dto.WholesaleResponse;
import com.example.backend.Wholesale.entity.WholesaleEnquiry;
import com.example.backend.Wholesale.repository.WholesaleRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class WholesaleService {

    private final WholesaleRepository repository;

    public WholesaleService(WholesaleRepository repository) {
        this.repository = repository;
    }

    // Save new enquiry
    public WholesaleResponse createEnquiry(WholesaleRequest request) {

        WholesaleEnquiry enquiry = new WholesaleEnquiry();

        enquiry.setBusinessName(request.getBusinessName().trim());
        enquiry.setPhone(request.getPhone().trim());
        enquiry.setEmail(request.getEmail().trim());
        enquiry.setQuantity(request.getQuantity());

        enquiry.setStatus("NEW");

        WholesaleEnquiry saved = repository.save(enquiry);

        return mapToResponse(saved);
    }

    // Admin: Get all enquiries
    public List<WholesaleResponse> getAllEnquiries() {

        return repository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Admin: Get enquiry by ID
    public WholesaleResponse getEnquiryById(Long id) {

        WholesaleEnquiry enquiry = repository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Enquiry not found"
                    )
                );

        return mapToResponse(enquiry);
    }

    // Admin: Update enquiry status
    @Transactional
    public WholesaleResponse updateStatus(Long id, String status) {

        if (!List.of("NEW", "CONTACTED", "CLOSED").contains(status)) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Invalid enquiry status"
            );
        }

        WholesaleEnquiry enquiry = repository.findById(id)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Enquiry not found"
                    )
                );

        enquiry.setStatus(status);

        return mapToResponse(enquiry);
    }

    private WholesaleResponse mapToResponse(WholesaleEnquiry enquiry) {

        return new WholesaleResponse(
            enquiry.getId(),
            enquiry.getBusinessName(),
            enquiry.getPhone(),
            enquiry.getEmail(),
            enquiry.getQuantity(),
            enquiry.getStatus(),
            enquiry.getCreatedAt()
        );
    }
}
