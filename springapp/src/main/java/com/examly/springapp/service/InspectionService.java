package com.examly.springapp.service;

import com.examly.springapp.dto.InspectionDTO;
import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.Inspection;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.ApplicationRepository;
import com.examly.springapp.repository.InspectionRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class InspectionService {

    @Autowired
    private InspectionRepository inspectionRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    public InspectionDTO createInspection(InspectionDTO dto) {
        Inspection inspection = new Inspection();
        inspection.setInspectionDate(dto.getInspectionDate());
        inspection.setReportDetails(dto.getReportDetails());
        inspection.setCompleted(dto.isCompleted());
        inspection.setGeoTagPhotoUrl(dto.getGeoTagPhotoUrl());
        inspection.setCreatedAt(dto.getCreatedAt());

        Application application = applicationRepository.findById(dto.getApplicationId())
                .orElseThrow(() -> new RuntimeException("Application not found"));
        User inspector = userRepository.findById(dto.getInspectorId())
                .orElseThrow(() -> new RuntimeException("Inspector not found"));

        inspection.setApplication(application);
        inspection.setInspector(inspector);

        inspection = inspectionRepository.save(inspection);
        dto.setId(inspection.getId());
        return dto;
    }

    public List<InspectionDTO> getAllInspections() {
        return inspectionRepository.findAll().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }
    
    public InspectionDTO getInspectionById(Long id) {
        return inspectionRepository.findById(id)
                .map(this::convertToDTO)
                .orElseThrow(() -> new RuntimeException("Inspection not found"));
    }

    public void deleteInspection(Long id) {
        inspectionRepository.deleteById(id);
    }

    private InspectionDTO convertToDTO(Inspection inspection) {
        InspectionDTO dto = new InspectionDTO();
        dto.setId(inspection.getId());
        dto.setApplicationId(inspection.getApplication().getId());
        dto.setInspectorId(inspection.getInspector().getId());
        dto.setInspectionDate(inspection.getInspectionDate());
        dto.setReportDetails(inspection.getReportDetails());
        dto.setCompleted(inspection.isCompleted());
        dto.setGeoTagPhotoUrl(inspection.getGeoTagPhotoUrl());
        dto.setCreatedAt(inspection.getCreatedAt());
        return dto;
    }
}