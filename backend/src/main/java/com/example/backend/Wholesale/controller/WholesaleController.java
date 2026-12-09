
package com.example.backend.Wholesale.controller;

import com.example.backend.Wholesale.dto.WholesaleRequest;
import com.example.backend.Wholesale.dto.WholesaleResponse;
import com.example.backend.Wholesale.service.WholesaleService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wholesale")
@CrossOrigin(origins = "http://localhost:5173")
public class WholesaleController {

    private final WholesaleService service;

    public WholesaleController(WholesaleService service) {
        this.service = service;
    }

    // PUBLIC: Customer or wholesaler submits enquiry
    @PostMapping("/enquiries")
    public ResponseEntity<WholesaleResponse> createEnquiry(
            @Valid @RequestBody WholesaleRequest request) {

        WholesaleResponse response = service.createEnquiry(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // ADMIN: Get all enquiries
    @GetMapping("/admin/enquiries")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<WholesaleResponse>> getAllEnquiries() {

        return ResponseEntity.ok(service.getAllEnquiries());
    }

    // ADMIN: Get one enquiry
    @GetMapping("/admin/enquiries/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<WholesaleResponse> getEnquiryById(
            @PathVariable Long id) {

        return ResponseEntity.ok(service.getEnquiryById(id));
    }

    // ADMIN: Update enquiry status
    @PatchMapping("/admin/enquiries/{id}/status")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<WholesaleResponse> updateStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return ResponseEntity.ok(
            service.updateStatus(id, status.toUpperCase())
        );
    }
}
