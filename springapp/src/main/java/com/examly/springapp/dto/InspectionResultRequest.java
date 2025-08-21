package com.examly.springapp.dto;


import com.examly.springapp.entity.InspectionStatus;
import java.util.List;
import java.util.Map;

/**
 * A Data Transfer Object used to submit the results of an inspection.
 * This record captures the payload from the inspector's submission form.
 */
public record InspectionResultRequest(
    InspectionStatus status,
    Map<String, Object> results,
    List<String> photoUrls
) {}