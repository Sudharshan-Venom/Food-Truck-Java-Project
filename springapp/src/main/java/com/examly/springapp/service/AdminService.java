package com.examly.springapp.service;

import com.examly.springapp.dto.AdminDashboardStatsDto;
import com.examly.springapp.dto.ApplicationSummaryDto;
import com.examly.springapp.dto.VendorProfileDto;
import com.examly.springapp.entity.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final ApplicationRepository applicationRepository;
    private final AssignmentRepository assignmentRepository;
    private final UserRepository userRepository;
    private final InspectionRepository inspectionRepository;
    private final VendorProfileRepository vendorProfileRepository;

    @Autowired
    public AdminService(ApplicationRepository applicationRepository, AssignmentRepository assignmentRepository,
                        UserRepository userRepository, InspectionRepository inspectionRepository,
                        VendorProfileRepository vendorProfileRepository) {
        this.applicationRepository = applicationRepository;
        this.assignmentRepository = assignmentRepository;
        this.userRepository = userRepository;
        this.inspectionRepository = inspectionRepository;
        this.vendorProfileRepository = vendorProfileRepository;
    }

    @Transactional(readOnly = true)
    public Page<ApplicationSummaryDto> getAllApplications(Pageable pageable) {
        return applicationRepository.findAll(pageable).map(this::convertToSummaryDto);
    }

    @Transactional(readOnly = true)
    public List<VendorProfileDto> getRunningFoodTrucks() {
        List<Application> approvedApps = applicationRepository.findByStatus(ApplicationStatus.APPROVED);
        List<Long> vendorIds = approvedApps.stream().map(app -> app.getVendor().getId()).collect(Collectors.toList());
        return vendorProfileRepository.findAllById(vendorIds)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public void assignReviewer(Long applicationId, Long reviewerId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        User reviewer = userRepository.findById(reviewerId)
                .orElseThrow(() -> new RuntimeException("Reviewer not found"));

        boolean isReviewer = reviewer.getRoles().stream().anyMatch(role -> role.getName().equals("ROLE_REVIEWER"));
        if (!isReviewer) {
            throw new IllegalArgumentException("User is not a reviewer.");
        }

        Assignment assignment = new Assignment();
        assignment.setApplication(application);
        assignment.setReviewer(reviewer);
        assignment.setAssignedAt(Instant.now());
        assignmentRepository.save(assignment);

        application.setStatus(ApplicationStatus.IN_REVIEW);
        applicationRepository.save(application);
    }

    @Transactional
    public void assignInspectorToVendor(Long vendorId, Long inspectorId) {
        User inspector = userRepository.findById(inspectorId)
                .orElseThrow(() -> new RuntimeException("Inspector not found"));

        Application approvedApp = applicationRepository.findByVendorIdAndStatus(vendorId, ApplicationStatus.APPROVED)
                .orElseThrow(() -> new RuntimeException("No approved application found for this vendor"));

        if (inspectionRepository.existsByApplicationId(approvedApp.getId())) {
            throw new IllegalStateException("An inspector is already assigned to this vendor's application.");
        }

        Inspection inspection = new Inspection();
        inspection.setApplication(approvedApp);
        inspection.setInspector(inspector);
        inspection.setStatus(InspectionStatus.PENDING);
        inspectionRepository.save(inspection);
    }

    @Transactional(readOnly = true)
    public AdminDashboardStatsDto getDashboardStatistics() {
        long totalApplications = applicationRepository.count();
        long pendingReview = applicationRepository.countByStatus(ApplicationStatus.SUBMITTED);
        long pendingInspection = inspectionRepository.countByStatus(InspectionStatus.PENDING);
        
        LocalDate startOfMonth = LocalDate.now().withDayOfMonth(1);
        Instant startOfMonthInstant = startOfMonth.atStartOfDay(ZoneId.systemDefault()).toInstant();
        long approvedThisMonth = applicationRepository.countByStatusAndUpdatedAtAfter(ApplicationStatus.APPROVED, startOfMonthInstant);

        Map<String, Long> applicationsByStatus = applicationRepository.findAll().stream()
                .collect(Collectors.groupingBy(app -> app.getStatus().toString(), Collectors.counting()));

        return new AdminDashboardStatsDto(totalApplications, pendingReview, pendingInspection, approvedThisMonth, applicationsByStatus);
    }

    private ApplicationSummaryDto convertToSummaryDto(Application app) {
        String vendorName = vendorProfileRepository.findByUserId(app.getVendor().getId())
                .map(VendorProfile::getName)
                .orElse(app.getVendor().getUsername());

        return new ApplicationSummaryDto(
                app.getId(),
                app.getVendor().getId(),
                vendorName,
                app.getStatus(),
                app.getSubmittedAt()
        );
    }

    private VendorProfileDto convertToDto(VendorProfile profile) {
        return new VendorProfileDto(
            profile.getId(),
            profile.getUser().getId(),
            profile.getName(),
            profile.getCuisineSpecialties(),
            profile.getOperatingRegion(),
            profile.getMenuHighlights(),
            profile.getPhoneNumber()
        );
    }
}