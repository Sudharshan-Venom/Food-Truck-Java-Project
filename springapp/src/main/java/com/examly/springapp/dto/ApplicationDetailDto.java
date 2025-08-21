package com.examly.springapp.dto;

import com.examly.springapp.entity.ApplicationStatus;
import java.time.Instant;
import java.util.Map;

/**
 * A detailed Data Transfer Object representing an application for review.
 * It combines application data with vendor profile information.
 */
public record ApplicationDetailDto(
    Long id,
    ApplicationStatus status,
    Instant submittedAt,
    Map<String, Object> applicationData,
    VendorInfo vendorInfo
) {

    /**
     * A nested record to hold summarized information about the vendor.
     */
    public record VendorInfo(
        Long vendorId,
        String username,
        String truckName,
        String cuisineSpecialties
    ) {}
}