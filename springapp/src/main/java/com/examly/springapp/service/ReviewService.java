package com.examly.springapp.service;

import com.examly.springapp.dto.ReviewDTO;
import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.Review;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.ApplicationRepository;
import com.examly.springapp.repository.ReviewRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    public List<ReviewDTO> getAllReviews() {
        return reviewRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public ReviewDTO getReviewById(Long id) {
        Optional<Review> review = reviewRepository.findById(id);
        return review.map(this::convertToDTO).orElse(null);
    }

    public ReviewDTO createReview(ReviewDTO dto) {
        Review review = new Review();

        Optional<Application> application = applicationRepository.findById(dto.getApplicationId());
        Optional<User> reviewer = userRepository.findById(dto.getReviewerId());

        if (application.isEmpty() || reviewer.isEmpty()) {
            return null;
        }

        review.setApplication(application.get());
        review.setReviewer(reviewer.get());
        review.setStatus(dto.getStatus());
        review.setComments(dto.getComments());
        review.setReviewedAt(dto.getReviewedAt());

        Review saved = reviewRepository.save(review);
        return convertToDTO(saved);
    }

    public void deleteReview(Long id) {
        reviewRepository.deleteById(id);
    }

    private ReviewDTO convertToDTO(Review review) {
        ReviewDTO dto = new ReviewDTO();
        dto.setId(review.getId());
        dto.setApplicationId(review.getApplication().getId());
        dto.setReviewerId(review.getReviewer().getId());
        dto.setStatus(review.getStatus());
        dto.setComments(review.getComments());
        dto.setReviewedAt(review.getReviewedAt());
        return dto;
    }
}
