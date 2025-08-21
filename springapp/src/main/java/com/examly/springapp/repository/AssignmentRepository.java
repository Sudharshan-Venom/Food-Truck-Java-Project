package com.examly.springapp.repository;

import com.examly.springapp.entity.ApplicationStatus;
import com.examly.springapp.entity.Assignment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface AssignmentRepository extends JpaRepository<Assignment, Long> {

    /**
     * Finds a page of assignments for a specific reviewer where the application
     * has a specific status. This now supports pagination and sorting.
     */
    Page<Assignment> findByReviewerIdAndApplicationStatus(Long reviewerId, ApplicationStatus status, Pageable pageable);
    
    /**
     * Finds a specific assignment for validation purposes.
     */
    Optional<Assignment> findByApplicationIdAndReviewerId(Long applicationId, Long reviewerId);
    
    /**
     * Finds an assignment by application ID to update it when an inspector is assigned.
     */
    Optional<Assignment> findByApplicationId(Long applicationId);
}