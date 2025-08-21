package com.examly.springapp.controller;

import com.examly.springapp.dto.AdminDashboardStatsDto;
import com.examly.springapp.dto.ApplicationSummaryDto;
import com.examly.springapp.dto.VendorProfileDto;
import com.examly.springapp.service.AdminService;
import com.examly.springapp.service.ReportingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:8081")
public class AdminController {

    private final AdminService adminService;
    private final ReportingService reportingService;

    @Autowired
    public AdminController(AdminService adminService, ReportingService reportingService) {
        this.adminService = adminService;
        this.reportingService = reportingService; // Correctly injected the service
    }

    /**
     * Gets a paginated and sortable list of ALL applications.
     */
    @GetMapping("/applications")
    public ResponseEntity<Page<ApplicationSummaryDto>> getAllApplications(Pageable pageable) {
        return ResponseEntity.ok(adminService.getAllApplications(pageable));
    }

    /**
     * Gets a list of all vendors with an APPROVED application status (running food trucks).
     */
    @GetMapping("/running-foodtrucks")
    public ResponseEntity<List<VendorProfileDto>> getRunningFoodTrucks() {
        return ResponseEntity.ok(adminService.getRunningFoodTrucks());
    }

    /**
     * Assigns a reviewer to a specific application.
     */
    @PutMapping("/applications/{appId}/assign-reviewer/{reviewerId}")
    public ResponseEntity<Void> assignReviewer(@PathVariable Long appId, @PathVariable Long reviewerId) {
        adminService.assignReviewer(appId, reviewerId);
        return ResponseEntity.ok().build();
    }
    
    /**
     * Assigns an inspector to a specific vendor (who is assumed to be approved).
     */
    @PutMapping("/vendors/{vendorId}/assign-inspector/{inspectorId}")
    public ResponseEntity<Void> assignInspectorToVendor(@PathVariable Long vendorId, @PathVariable Long inspectorId) {
        adminService.assignInspectorToVendor(vendorId, inspectorId);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/dashboard-stats")
    public ResponseEntity<AdminDashboardStatsDto> getDashboardStats() {
        return ResponseEntity.ok(adminService.getDashboardStatistics());
    }

    @GetMapping("/reports/applications.csv")
    public ResponseEntity<byte[]> downloadApplicationsReport() {
        byte[] csv = reportingService.generateApplicationsCsvReport();
        String filename = "applications-report-" + LocalDate.now() + ".csv";
        
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + filename + "\"")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csv);
    }
}