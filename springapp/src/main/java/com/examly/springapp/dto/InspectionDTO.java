package com.examly.springapp.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class InspectionDTO {
    private Long id;
    private Long applicationId;
    private Long inspectorId;
    private LocalDate inspectionDate;
    private String reportDetails;
    private boolean completed;
    private String geoTagPhotoUrl;
    private LocalDateTime createdAt;

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getApplicationId() { return applicationId; }
    public void setApplicationId(Long applicationId) { this.applicationId = applicationId; }

    public Long getInspectorId() { return inspectorId; }
    public void setInspectorId(Long inspectorId) { this.inspectorId = inspectorId; }

    public LocalDate getInspectionDate() { return inspectionDate; }
    public void setInspectionDate(LocalDate inspectionDate) { this.inspectionDate = inspectionDate; }

    public String getReportDetails() { return reportDetails; }
    public void setReportDetails(String reportDetails) { this.reportDetails = reportDetails; }

    public boolean isCompleted() { return completed; }
    public void setCompleted(boolean completed) { this.completed = completed; }

    public String getGeoTagPhotoUrl() { return geoTagPhotoUrl; }
    public void setGeoTagPhotoUrl(String geoTagPhotoUrl) { this.geoTagPhotoUrl = geoTagPhotoUrl; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
