package com.examly.springapp.service;

import com.examly.springapp.dto.InspectionResultRequest;
import com.examly.springapp.entity.Inspection;
import com.examly.springapp.entity.InspectionStatus;
import com.examly.springapp.repository.InspectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

@Service
public class InspectorService {

    private final InspectionRepository inspectionRepository;
    private final LicenseService licenseService;

    @Autowired
    public InspectorService(InspectionRepository inspectionRepository, LicenseService licenseService) {
        this.inspectionRepository = inspectionRepository;
        this.licenseService = licenseService;
    }

    @Transactional(readOnly = true)
    public Page<Inspection> getAssignedInspections(Long inspectorId, Pageable pageable) {
        return inspectionRepository.findByInspectorIdAndStatus(inspectorId, InspectionStatus.PENDING, pageable);
    }

    @Transactional
    public void submitInspectionResults(Long inspectionId, Long inspectorId, InspectionResultRequest request) {
        Inspection inspection = inspectionRepository.findById(inspectionId)
                .orElseThrow(() -> new RuntimeException("Inspection not found with ID: " + inspectionId));

        if (!inspection.getInspector().getId().equals(inspectorId)) {
            throw new SecurityException("This inspection is not assigned to you.");
        }

        inspection.setStatus(request.status());
        inspection.setResults(request.results());
        inspection.setPhotoUrls(request.photoUrls());
        inspection.setCompletedAt(Instant.now());
        inspectionRepository.save(inspection);

        if (request.status() == InspectionStatus.COMPLETED) {
            licenseService.issueLicenseForApplication(inspection.getApplication().getId());
        }
    }
}