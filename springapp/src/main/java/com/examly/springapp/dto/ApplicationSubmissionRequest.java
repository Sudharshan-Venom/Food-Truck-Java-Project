package com.examly.springapp.dto;

import java.util.List;
import java.util.Map;

public record ApplicationSubmissionRequest(
    Map<String, Object> applicationData,
    List<Long> documentIds
) {}