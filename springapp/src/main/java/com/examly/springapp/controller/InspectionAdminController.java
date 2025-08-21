package com.examly.springapp.controller;

import com.examly.springapp.entity.Inspection;
import com.examly.springapp.service.InspectionAdminService; // You will create this new service
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/inspections")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:8081")

public class InspectionAdminController {

    private final InspectionAdminService inspectionAdminService;

    @Autowired
    public InspectionAdminController(InspectionAdminService inspectionAdminService) {
        this.inspectionAdminService = inspectionAdminService;
    }

    @GetMapping
    public ResponseEntity<List<Inspection>> getAllInspections() {
        return ResponseEntity.ok(inspectionAdminService.findAll());
    }
    
    @PostMapping
    public ResponseEntity<Inspection> addInspection(@RequestBody Inspection inspection) {
        return ResponseEntity.ok(inspectionAdminService.save(inspection));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInspection(@PathVariable Long id) {
        inspectionAdminService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
