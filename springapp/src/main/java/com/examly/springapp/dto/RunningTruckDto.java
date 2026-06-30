package com.examly.springapp.dto;

import com.examly.springapp.entity.InspectionStatus;
import java.time.LocalDate;

public record RunningTruckDto(
    Long vendorId,
    Long applicationId,
    String truckName,
    String cuisineSpecialties,
    String operatingRegion,
    InspectionStatus lastInspectionStatus,
    String assignedInspector
) {
    // This is the constructor that takes all fields as arguments.
    public RunningTruckDto(Long vendorId, Long applicationId, String truckName, String cuisineSpecialties, String operatingRegion, InspectionStatus lastInspectionStatus, String assignedInspector) {
        this.vendorId = vendorId;
        this.applicationId = applicationId;
        this.truckName = truckName;
        this.cuisineSpecialties = cuisineSpecialties;
        this.operatingRegion = operatingRegion;
        this.lastInspectionStatus = lastInspectionStatus;
        this.assignedInspector = assignedInspector;
    }
}