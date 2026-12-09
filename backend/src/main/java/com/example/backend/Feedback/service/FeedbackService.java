
package com.example.backend.Feedback.service;

import com.example.backend.Feedback.dto.FeedbackRequest;
import com.example.backend.Feedback.dto.FeedbackResponse;
import com.example.backend.Feedback.entity.Feedback;
import com.example.backend.Feedback.repository.FeedbackRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class FeedbackService {

    private final FeedbackRepository feedbackRepository;

    public FeedbackService(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    // Save customer feedback
    @Transactional
    public FeedbackResponse saveFeedback(FeedbackRequest request) {

        Feedback feedback = new Feedback();

        feedback.setUserName(request.getUserName().trim());
        feedback.setProductName(request.getProductName().trim());
        feedback.setMessage(request.getMessage().trim());
        feedback.setRating(request.getRating());

        Feedback savedFeedback = feedbackRepository.save(feedback);

        return mapToResponse(savedFeedback);
    }

    // Get all feedback for admin dashboard
    @Transactional(readOnly = true)
    public List<FeedbackResponse> getAllFeedback() {

        return feedbackRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get a single feedback by ID
    @Transactional(readOnly = true)
    public FeedbackResponse getFeedbackById(Long id) {

        Feedback feedback = feedbackRepository.findById(id)
                .orElseThrow(() ->
                        new IllegalArgumentException(
                                "Feedback not found with ID: " + id
                        )
                );

        return mapToResponse(feedback);
    }

    private FeedbackResponse mapToResponse(Feedback feedback) {

        return new FeedbackResponse(
                feedback.getId(),
                feedback.getUserName(),
                feedback.getProductName(),
                feedback.getMessage(),
                feedback.getRating(),
                feedback.getCreatedAt(),
                feedback.isShowToUsers()
        );
    }



    public void deleteFeedback(Long id) {
        Feedback feedback = feedbackRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Feedback not found with ID: " + id)
                );

        feedbackRepository.delete(feedback);
    }

    // Get only feedback approved by admin
public List<FeedbackResponse> getPublishedFeedback() {
    return feedbackRepository
            .findAllByShowToUsersTrueOrderByCreatedAtDesc()
            .stream()
            .map(this::mapToResponse)
            .toList();
}

// Admin approves or hides feedback
public FeedbackResponse updateFeedbackVisibility(Long id, boolean showToUsers) {
    Feedback feedback = feedbackRepository.findById(id)
            .orElseThrow(() ->
                    new RuntimeException("Feedback not found: " + id));

    feedback.setShowToUsers(showToUsers);

    return mapToResponse(feedbackRepository.save(feedback));
}

}
