package com.examly.springapp.controller;

import com.examly.springapp.dto.PendingApplicationDto;
import com.examly.springapp.dto.RunningTruckDto;
import com.examly.springapp.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/admin") // Base path for all admin actions
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:8081")
public class AdminController {

    private final AdminService adminService;

    @Autowired
    public AdminController(AdminService adminService) {
        this.adminService = adminService;
    }

    // This endpoint now correctly resolves to /api/admin/applications/pending
    @GetMapping("/applications/pending")
    public ResponseEntity<List<PendingApplicationDto>> getPendingApplications() {
        return ResponseEntity.ok(adminService.getPendingApplications());
    }

    // This endpoint now correctly resolves to /api/admin/running-foodtrucks
    @GetMapping("/running-foodtrucks")
    public ResponseEntity<List<RunningTruckDto>> getRunningFoodTrucks() {
        return ResponseEntity.ok(adminService.getRunningFoodTrucks());
    }

    @PutMapping("/applications/{appId}/assign-reviewer/{reviewerId}")
    public ResponseEntity<Void> assignReviewer(@PathVariable Long appId, @PathVariable Long reviewerId) {
        adminService.assignReviewer(appId, reviewerId);
        return ResponseEntity.ok().build();
    }
    
    @PutMapping("/vendors/{vendorId}/assign-inspector/{inspectorId}")
    public ResponseEntity<Void> assignInspectorToVendor(@PathVariable Long vendorId, @PathVariable Long inspectorId) {
        adminService.assignInspector(vendorId, inspectorId);
        return ResponseEntity.ok().build();
    }
}