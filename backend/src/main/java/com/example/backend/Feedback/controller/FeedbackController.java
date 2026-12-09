
package com.example.backend.Feedback.controller;

import com.example.backend.Feedback.dto.FeedbackRequest;
import com.example.backend.Feedback.dto.FeedbackResponse;
import com.example.backend.Feedback.service.FeedbackService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "http://localhost:5173")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    // PUBLIC: Customer submits feedback
    @PostMapping
    public ResponseEntity<FeedbackResponse> submitFeedback(
            @Valid @RequestBody FeedbackRequest request) {

        FeedbackResponse response =
                feedbackService.saveFeedback(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // ADMIN ONLY: Get all customer feedback
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<FeedbackResponse>> getAllFeedback() {

        return ResponseEntity.ok(
                feedbackService.getAllFeedback()
        );
    }

    // ADMIN ONLY: Get feedback by ID
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<FeedbackResponse> getFeedbackById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                feedbackService.getFeedbackById(id)
        );
    }


    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteFeedback(@PathVariable Long id) {
        feedbackService.deleteFeedback(id);
        return ResponseEntity.noContent().build();
    }

    // Public: show only admin-approved feedback
    @GetMapping("/published")
    public ResponseEntity<List<FeedbackResponse>> getPublishedFeedback() {
        return ResponseEntity.ok(feedbackService.getPublishedFeedback());
    }

    // Admin: approve or hide a feedback
    @PatchMapping("/{id}/visibility")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<FeedbackResponse> updateFeedbackVisibility(
            @PathVariable Long id,
            @RequestParam boolean showToUsers
    ) {
        return ResponseEntity.ok(
                feedbackService.updateFeedbackVisibility(id, showToUsers)
        );
    }

}
