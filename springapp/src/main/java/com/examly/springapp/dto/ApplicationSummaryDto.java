package com.examly.springapp.dto;

import com.examly.springapp.entity.ApplicationStatus;
import java.time.Instant;

/**
 * A Data Transfer Object representing a summarized view of an application.
 * Used for admin dashboards and list views where full details are not required.
 */
public record ApplicationSummaryDto(
    Long id,
    Long vendorId,
    String vendorName, // More user-friendly than just the ID
    ApplicationStatus status,
    Instant submittedAt
) {}