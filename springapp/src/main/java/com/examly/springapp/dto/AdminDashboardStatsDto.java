package com.examly.springapp.dto;

import java.util.Map;

public record AdminDashboardStatsDto(
    long totalApplications,
    long pendingReview,
    long pendingInspection,
    long approvedThisMonth,
    Map<String, Long> applicationsByStatus
) {}