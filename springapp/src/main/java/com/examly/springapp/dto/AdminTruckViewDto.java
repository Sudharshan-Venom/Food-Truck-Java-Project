package com.examly.springapp.dto;

import com.examly.springapp.entity.InspectionStatus;
import java.time.LocalDate;

public record AdminTruckViewDto(
    Long vendorId,
    Long applicationId,
    String truckName,
    String vendorUsername,
    String assignedInspector, // The inspector's username
    LocalDate lastInspectionDate,
    InspectionStatus lastInspectionStatus
) {}