package com.examly.springapp.controller;

import com.examly.springapp.dto.ApplicationDetailDto;
import com.examly.springapp.dto.ReviewActionRequest;
import com.examly.springapp.security.services.UserDetailsImpl;
import com.examly.springapp.service.ReviewerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/reviewer/applications")
@PreAuthorize("hasRole('REVIEWER')")
@CrossOrigin(origins = "http://localhost:8081")
public class ReviewerController {

    private final ReviewerService reviewerService;

    @Autowired
    public ReviewerController(ReviewerService reviewerService) {
        this.reviewerService = reviewerService;
    }

      @GetMapping("/reviews/completed")
    public ResponseEntity<Page<ApplicationDetailDto>> getCompletedReviews(Pageable pageable) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Page<ApplicationDetailDto> reviewsPage = reviewerService.getCompletedReviews(userDetails.getId(), pageable);
        return ResponseEntity.ok(reviewsPage);
    }

    @GetMapping("/assigned")
    public ResponseEntity<Page<ApplicationDetailDto>> getAssignedApplications(Pageable pageable) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Page<ApplicationDetailDto> applicationsPage = reviewerService.getAssignedApplications(userDetails.getId(), pageable);
        return ResponseEntity.ok(applicationsPage);
    }

    @PutMapping("/{appId}/status")
    public ResponseEntity<Void> updateApplicationStatus(@PathVariable Long appId, @RequestBody ReviewActionRequest request) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        try {
            reviewerService.performReview(userDetails.getId(), appId, request);
            return ResponseEntity.ok().build();
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (SecurityException e) {
            return ResponseEntity.status(403).build();
        }
    }
}