package com.examly.springapp.dto;

import java.time.Instant;

public record PendingApplicationDto(
    Long applicationId,
    String vendorUsername,
    String truckName,
    String assignedReviewer // Will be null or the reviewer's username
) {

   } 