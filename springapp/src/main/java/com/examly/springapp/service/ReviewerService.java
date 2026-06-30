package com.examly.springapp.service;

import com.examly.springapp.dto.ApplicationDetailDto;
import com.examly.springapp.dto.ReviewActionRequest;
import com.examly.springapp.entity.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Arrays;
import java.util.List;

@Service
public class ReviewerService {

    private final AssignmentRepository assignmentRepository;
    private final ApplicationRepository applicationRepository;
    private final ReviewHistoryRepository reviewHistoryRepository;
    private final UserRepository userRepository;
    private final VendorProfileRepository vendorProfileRepository;

    @Autowired
    public ReviewerService(AssignmentRepository assignmentRepository,
                           ApplicationRepository applicationRepository,
                           ReviewHistoryRepository reviewHistoryRepository,
                           UserRepository userRepository,
                           VendorProfileRepository vendorProfileRepository) {
        this.assignmentRepository = assignmentRepository;
        this.applicationRepository = applicationRepository;
        this.reviewHistoryRepository = reviewHistoryRepository;
        this.userRepository = userRepository;
        this.vendorProfileRepository = vendorProfileRepository;
    }

    @Transactional(readOnly = true)
    public Page<ApplicationDetailDto> getAssignedApplications(Long reviewerId, Pageable pageable) {
        Page<Assignment> assignmentPage = assignmentRepository.findByReviewerIdAndApplicationStatus(
            reviewerId, 
            ApplicationStatus.IN_REVIEW, 
            pageable
        );
        
        return assignmentPage.map(assignment -> convertToDetailDto(assignment.getApplication()));
    }

      @Transactional(readOnly = true)
    public Page<ApplicationDetailDto> getCompletedReviews(Long reviewerId, Pageable pageable) {
        List<ApplicationStatus> completedStatuses = Arrays.asList(ApplicationStatus.APPROVED, ApplicationStatus.REJECTED);
        Page<Assignment> assignmentPage = assignmentRepository.findByReviewerIdAndApplicationStatusIn(
            reviewerId, 
            completedStatuses, 
            pageable
        );
        return assignmentPage.map(assignment -> convertToDetailDto(assignment.getApplication()));
    }
    
    @Transactional
    public void performReview(Long reviewerId, Long applicationId, ReviewActionRequest request) {
        assignmentRepository.findByApplicationIdAndReviewerId(applicationId, reviewerId)
                .orElseThrow(() -> new SecurityException("This application is not assigned to the current reviewer."));

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        User reviewer = userRepository.findById(reviewerId)
                .orElseThrow(() -> new RuntimeException("Reviewer not found"));

        if (request.newStatus() == ApplicationStatus.REJECTED && (request.comments() == null || request.comments().isBlank())) {
            throw new IllegalArgumentException("Comments are mandatory when rejecting an application.");
        }

        application.setStatus(request.newStatus());
        application.setUpdatedAt(Instant.now());
        applicationRepository.save(application);

        ReviewHistory history = new ReviewHistory();
        history.setApplication(application);
        history.setReviewer(reviewer);
        history.setAction(request.newStatus());
        history.setComments(request.comments());
        history.setTimestamp(Instant.now());
        reviewHistoryRepository.save(history);
    }
    
    private ApplicationDetailDto convertToDetailDto(Application app) {
        VendorProfile profile = vendorProfileRepository.findByUserId(app.getVendor().getId())
                .orElse(new VendorProfile());

        ApplicationDetailDto.VendorInfo vendorInfo = new ApplicationDetailDto.VendorInfo(
                app.getVendor().getId(),
                app.getVendor().getUsername(),
                profile.getName(),
                profile.getCuisineSpecialties()
        );

        return new ApplicationDetailDto(
                app.getId(),
                app.getStatus(),
                app.getSubmittedAt(),
                app.getApplicationData(),
                vendorInfo
        );
    }
}