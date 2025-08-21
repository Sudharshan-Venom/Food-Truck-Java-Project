package com.examly.springapp.controller;

import com.examly.springapp.dto.ApplicationDto;
import com.examly.springapp.entity.User; // Import the User entity
import com.examly.springapp.repository.UserRepository; // Import the UserRepository
import com.examly.springapp.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/vendor/applications")
@PreAuthorize("hasRole('VENDOR')")
@CrossOrigin(origins = "http://localhost:8081")
public class ApplicationController {

    private final ApplicationService applicationService;
    private final UserRepository userRepository; // Inject UserRepository

    @Autowired
    public ApplicationController(ApplicationService applicationService, UserRepository userRepository) {
        this.applicationService = applicationService;
        this.userRepository = userRepository; // Assign in constructor
    }

    @PostMapping
    public ResponseEntity<ApplicationDto> submitApplication(@RequestBody Map<String, Object> applicationData) {
        // Get the current user's ID
        Long userId = getCurrentUserId();
        ApplicationDto appDto = applicationService.submitApplication(userId, applicationData);
        return ResponseEntity.status(HttpStatus.CREATED).body(appDto);
    }

    @GetMapping
    public ResponseEntity<List<ApplicationDto>> getMyApplications() {
        // Get the current user's ID
        Long userId = getCurrentUserId();
        List<ApplicationDto> applications = applicationService.getApplicationsForVendor(userId);
        return ResponseEntity.ok(applications);
    }

    /**
     * Helper method to get the ID of the currently authenticated user.
     */
    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String currentUsername = authentication.getName();
        User user = userRepository.findByUsername(currentUsername)
                .orElseThrow(() -> new RuntimeException("Authenticated user not found in database"));
        return user.getId();
    }
}