// src/main/java/com/foodtruck/repository/LicenseRepository.java
package com.examly.springapp.repository;

import com.examly.springapp.entity.License;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface LicenseRepository extends JpaRepository<License, Long> {
    boolean existsByApplicationId(Long applicationId);
    Optional<License> findByIdAndVendorId(Long id, Long vendorId);
        List<License> findByIsActiveTrueAndExpiryDateBetween(LocalDate startDate, LocalDate endDate);

}