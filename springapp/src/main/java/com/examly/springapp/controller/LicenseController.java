// src/main/java/com/foodtruck/controller/LicenseController.java
package com.examly.springapp.controller;

import com.examly.springapp.security.services.UserDetailsImpl;
import com.examly.springapp.service.LicenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/vendor/license")
@PreAuthorize("hasRole('VENDOR')")
@CrossOrigin(origins = "http://localhost:8081")

public class LicenseController {

    private final LicenseService licenseService;

    @Autowired
    public LicenseController(LicenseService licenseService) {
        this.licenseService = licenseService;
    }

    @GetMapping("/{licenseId}/download")
    public ResponseEntity<byte[]> downloadLicensePdf(@PathVariable Long licenseId) {
        UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        byte[] pdfContents = licenseService.getLicensePdf(licenseId, userDetails.getId());

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        String filename = "FoodTruckLicense-" + licenseId + ".pdf";
        headers.setContentDisposition(ContentDisposition.attachment().filename(filename).build());
        headers.setCacheControl("must-revalidate, post-check=0, pre-check=0");

        return new ResponseEntity<>(pdfContents, headers, HttpStatus.OK);
    }
}