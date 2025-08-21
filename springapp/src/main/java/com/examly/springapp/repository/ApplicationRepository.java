package com.examly.springapp.repository;

import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.List;
import java.util.Optional; // Import Optional

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    List<Application> findByStatus(ApplicationStatus status);

    long countByStatus(ApplicationStatus status);

    long countByStatusAndUpdatedAtAfter(ApplicationStatus status, Instant timestamp);

    List<Application> findByVendorIdOrderBySubmittedAtDesc(Long vendorId);

    // --- ADD THIS METHOD ---
    // Finds a specific application for a vendor with a given status.
    // Used by AdminService to find the approved application before assigning an inspector.
    Optional<Application> findByVendorIdAndStatus(Long vendorId, ApplicationStatus status);
}