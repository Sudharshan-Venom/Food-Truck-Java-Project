// src/main/java/com/foodtruck/dto/ReviewActionRequest.java
package com.examly.springapp.dto;

import com.examly.springapp.entity.ApplicationStatus;

public record ReviewActionRequest(
    ApplicationStatus newStatus,
    String comments
) {}