package com.examly.springapp.controller;

import com.examly.springapp.dto.InspectionResultRequest;
import com.examly.springapp.entity.Inspection;
import com.examly.springapp.security.services.UserDetailsImpl;
import com.examly.springapp.service.InspectorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/inspector/inspections")
@PreAuthorize("hasRole('INSPECTOR')")
@CrossOrigin(origins = "http://localhost:8081")
public class InspectorController {

    private final InspectorService inspectorService;

    @Autowired
    public InspectorController(InspectorService inspectorService) {
        this.inspectorService = inspectorService;
    }

    @GetMapping("/assigned")
    public ResponseEntity<Page<Inspection>> getAssignedInspections(Pageable pageable) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        Page<Inspection> inspections = inspectorService.getAssignedInspections(userDetails.getId(), pageable);
        return ResponseEntity.ok(inspections);
    }

    @PostMapping("/{inspectionId}/execute")
    public ResponseEntity<Void> executeInspection(@PathVariable Long inspectionId, @RequestBody InspectionResultRequest request) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        inspectorService.submitInspectionResults(inspectionId, userDetails.getId(), request);
        return ResponseEntity.ok().build();
    }
}