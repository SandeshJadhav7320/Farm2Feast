
package com.example.backend.Feedback.repository;

import com.example.backend.Feedback.entity.Feedback;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FeedbackRepository
        extends JpaRepository<Feedback, Long> {

    List<Feedback> findAllByOrderByCreatedAtDesc();
    List<Feedback> findAllByShowToUsersTrueOrderByCreatedAtDesc();
}
