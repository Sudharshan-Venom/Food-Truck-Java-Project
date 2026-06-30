package com.examly.springapp.repository;

import com.examly.springapp.entity.ApplicationStatus;
import com.examly.springapp.entity.Assignment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {

    // Finds tasks that are currently IN_REVIEW
    Page<Assignment> findByReviewerIdAndApplicationStatus(Long reviewerId, ApplicationStatus status, Pageable pageable);
    
    // --- ADD THIS NEW METHOD ---
    // This finds tasks that have been completed (approved or rejected)
    Page<Assignment> findByReviewerIdAndApplicationStatusIn(Long reviewerId, List<ApplicationStatus> statuses, Pageable pageable);

    Optional<Assignment> findByApplicationIdAndReviewerId(Long applicationId, Long reviewerId);
    
    Optional<Assignment> findByApplicationId(Long applicationId);
}