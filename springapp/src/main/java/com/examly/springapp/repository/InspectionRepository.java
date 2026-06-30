// src/main/java/com/foodtruck/repository/InspectionRepository.java
package com.examly.springapp.repository;

import com.examly.springapp.entity.Inspection;
import com.examly.springapp.entity.InspectionStatus;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;




@Repository
public interface InspectionRepository extends JpaRepository<Inspection, Long> {
    List<Inspection> findByInspectorIdAndStatus(Long inspectorId, InspectionStatus status);
    long countByStatus(InspectionStatus status);
    boolean existsByApplicationId(Long id);
        Page<Inspection> findByInspectorIdAndStatus(Long inspectorId, InspectionStatus status, Pageable pageable);
 // --- ADD THIS NEW METHOD ---
    // Finds all inspections with a specific status (e.g., COMPLETED)
    List<Inspection> findByStatus(InspectionStatus status);
    Optional<Inspection> findByApplicationId(Long id);
}