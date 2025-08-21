package com.examly.springapp.dto;

import com.examly.springapp.entity.ApplicationStatus;
import java.time.Instant;
import java.util.Map;

public class ApplicationDto {

    private Long id;
    private Long vendorId;
    private Map<String, Object> applicationData;
    private ApplicationStatus status;
    private Instant submittedAt;
    private Instant updatedAt;

    // Constructors
    public ApplicationDto() {}

    public ApplicationDto(Long id, Long vendorId, Map<String, Object> applicationData,
                          ApplicationStatus status, Instant submittedAt, Instant updatedAt) {
        this.id = id;
        this.vendorId = vendorId;
        this.applicationData = applicationData;
        this.status = status;
        this.submittedAt = submittedAt;
        this.updatedAt = updatedAt;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getVendorId() {
        return vendorId;
    }

    public void setVendorId(Long vendorId) {
        this.vendorId = vendorId;
    }

    public Map<String, Object> getApplicationData() {
        return applicationData;
    }

    public void setApplicationData(Map<String, Object> applicationData) {
        this.applicationData = applicationData;
    }

    public ApplicationStatus getStatus() {
        return status;
    }

    public void setStatus(ApplicationStatus status) {
        this.status = status;
    }

    public Instant getSubmittedAt() {
        return submittedAt;
    }

    public void setSubmittedAt(Instant submittedAt) {
        this.submittedAt = submittedAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(Instant updatedAt) {
        this.updatedAt = updatedAt;
    }
}