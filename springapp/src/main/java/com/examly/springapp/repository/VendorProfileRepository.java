// src/main/java/com/foodtruck/repository/VendorProfileRepository.java
package com.examly.springapp.repository;

import com.examly.springapp.entity.VendorProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface VendorProfileRepository extends JpaRepository<VendorProfile, Long> {
    Optional<VendorProfile> findByUserId(Long userId);
}