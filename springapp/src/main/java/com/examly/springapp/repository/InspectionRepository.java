package com.examly.springapp.repository;

import com.examly.springapp.entity.Inspection;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InspectionRepository extends JpaRepository<Inspection, Long> {
    List<Inspection> findByApplicationId(Long applicationId);
    List<Inspection> findByInspectorId(Long inspectorId);
}
