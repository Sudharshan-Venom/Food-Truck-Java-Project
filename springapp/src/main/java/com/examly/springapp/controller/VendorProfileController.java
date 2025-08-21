package com.examly.springapp.controller;

import com.examly.springapp.dto.VendorProfileDto;
import com.examly.springapp.security.services.UserDetailsImpl;
import com.examly.springapp.service.VendorProfileService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vendor")
@CrossOrigin(origins = "http://localhost:8081")
public class VendorProfileController {

    private final VendorProfileService vendorProfileService;

    public VendorProfileController(VendorProfileService vendorProfileService) {
        this.vendorProfileService = vendorProfileService;
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<VendorProfileDto> getVendorProfile() {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        VendorProfileDto profileDto = vendorProfileService.getProfileByUserId(userDetails.getId());
        if (profileDto == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(profileDto);
    }

    /**
     * POST mapping to create a new vendor profile.
     */
    @PostMapping("/profile")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<VendorProfileDto> createVendorProfile(@RequestBody VendorProfileDto profileDto) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        // The same service method handles creation
        VendorProfileDto createdProfile = vendorProfileService.createOrUpdateProfile(userDetails.getId(), profileDto);
        return ResponseEntity.ok(createdProfile);
    }

    /**
     * PUT mapping to update an existing vendor profile.
     */
    @PutMapping("/profile")
    @PreAuthorize("hasRole('VENDOR')")
    public ResponseEntity<VendorProfileDto> updateVendorProfile(@RequestBody VendorProfileDto profileDto) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        VendorProfileDto updatedProfile = vendorProfileService.createOrUpdateProfile(userDetails.getId(), profileDto);
        return ResponseEntity.ok(updatedProfile);
    }
}