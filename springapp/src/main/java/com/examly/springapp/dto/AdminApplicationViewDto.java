package com.examly.springapp.dto;

import com.examly.springapp.entity.ApplicationStatus;
import java.time.Instant;

public record AdminApplicationViewDto(
    Long applicationId,
    String vendorUsername,
    String truckName,
    ApplicationStatus status,
    Instant submittedAt,
    String assignedReviewer // Will be null or the reviewer's username
) {}