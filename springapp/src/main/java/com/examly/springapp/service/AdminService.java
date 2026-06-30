package com.examly.springapp.service;

import com.examly.springapp.dto.PendingApplicationDto;
import com.examly.springapp.dto.RunningTruckDto;
import com.examly.springapp.entity.*;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Optional;
import java.util.Set;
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
    public List<PendingApplicationDto> getPendingApplications() {
        // Fetches applications with SUBMITTED or IN_REVIEW status
        List<ApplicationStatus> pendingStatuses = List.of(ApplicationStatus.SUBMITTED, ApplicationStatus.IN_REVIEW);
        return applicationRepository.findByStatusIn(pendingStatuses)
                .stream()
                .map(this::convertToPendingDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<RunningTruckDto> getRunningFoodTrucks() {
        // 1. Find all applications that have been approved by a reviewer.
        List<Application> approvedApps = applicationRepository.findByStatus(ApplicationStatus.APPROVED);

        // 2. Find all inspections that have FAILED.
        List<Inspection> failedInspections = inspectionRepository.findByStatus(InspectionStatus.FAILED);
        
        // 3. Create a Set of the application IDs from the failed inspections for efficient lookup.
        Set<Long> failedApplicationIds = failedInspections.stream()
                .map(inspection -> inspection.getApplication().getId())
                .collect(Collectors.toSet());

        // 4. Filter the list of approved applications.
        // Keep an application only if its ID is NOT in the set of failed application IDs.
        return approvedApps.stream()
                .filter(app -> !failedApplicationIds.contains(app.getId()))
                .map(this::convertToRunningDto)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public void assignReviewer(Long applicationId, Long reviewerId) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        User reviewer = userRepository.findById(reviewerId)
                .orElseThrow(() -> new RuntimeException("Reviewer not found"));

        Assignment assignment = assignmentRepository.findByApplicationId(applicationId)
                .orElse(new Assignment());
        
        assignment.setApplication(application);
        assignment.setReviewer(reviewer);
        assignment.setAssignedAt(Instant.now());
        assignmentRepository.save(assignment);

        // Update status only if it was SUBMITTED
        if (application.getStatus() == ApplicationStatus.SUBMITTED) {
            application.setStatus(ApplicationStatus.IN_REVIEW);
            applicationRepository.save(application);
        }
    }

    @Transactional
    public void assignInspector(Long vendorId, Long inspectorId) {
        User inspector = userRepository.findById(inspectorId)
                .orElseThrow(() -> new RuntimeException("Inspector not found"));
        Application approvedApp = applicationRepository.findByVendorIdAndStatus(vendorId, ApplicationStatus.APPROVED)
                .orElseThrow(() -> new RuntimeException("No approved application found for this vendor"));

        Inspection inspection = inspectionRepository.findByApplicationId(approvedApp.getId())
                .orElse(new Inspection());

        inspection.setApplication(approvedApp);
        inspection.setInspector(inspector);
        if (inspection.getId() == null) { // Only set to PENDING on the first assignment
            inspection.setStatus(InspectionStatus.PENDING);
        }
        inspectionRepository.save(inspection);
    }

    private PendingApplicationDto convertToPendingDto(Application app) {
        VendorProfile profile = vendorProfileRepository.findByUserId(app.getVendor().getId()).orElse(new VendorProfile());
        String reviewerName = assignmentRepository.findByApplicationId(app.getId())
                .map(a -> a.getReviewer().getUsername())
                .orElse(null);
        return new PendingApplicationDto(app.getId(), app.getVendor().getUsername(), profile.getName(), reviewerName);
    }

    private RunningTruckDto convertToRunningDto(Application app) {
        VendorProfile profile = vendorProfileRepository.findByUserId(app.getVendor().getId()).orElse(new VendorProfile());
        Optional<Inspection> inspectionOpt = inspectionRepository.findByApplicationId(app.getId());
        
        return new RunningTruckDto(
            app.getVendor().getId(),
            app.getId(),
            profile.getName(),
            profile.getCuisineSpecialties(),
            profile.getOperatingRegion(),
            inspectionOpt.map(Inspection::getStatus).orElse(null),
            inspectionOpt.map(insp -> insp.getInspector().getUsername()).orElse(null)
        );
    }
}