// src/main/java/com/foodtruck/service/LicenseService.java
package com.examly.springapp.service;

import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.ApplicationStatus;
import com.examly.springapp.entity.License;
import com.examly.springapp.entity.VendorProfile;
import com.examly.springapp.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class LicenseService {

    private final LicenseRepository licenseRepository;
    private final ApplicationRepository applicationRepository;
    private final VendorProfileRepository vendorProfileRepository;
    private final PdfGenerationService pdfGenerationService;

    @Autowired
    public LicenseService(LicenseRepository licenseRepository, ApplicationRepository applicationRepository, VendorProfileRepository vendorProfileRepository, PdfGenerationService pdfGenerationService) {
        this.licenseRepository = licenseRepository;
        this.applicationRepository = applicationRepository;
        this.vendorProfileRepository = vendorProfileRepository;
        this.pdfGenerationService = pdfGenerationService;
    }

    @Transactional
    public void issueLicenseForApplication(Long applicationId) {
        if (licenseRepository.existsByApplicationId(applicationId)) {
            System.out.println("License already exists for application: " + applicationId);
            return;
        }

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        License license = new License();
        license.setApplication(application);
        license.setVendor(application.getVendor());
        license.setLicenseNumber(generateUniqueLicenseNumber());
        license.setIssueDate(LocalDate.now());
        license.setExpiryDate(LocalDate.now().plusYears(1));
        license.setActive(true);

        licenseRepository.save(license);
        
        // Finalize application status
        application.setStatus(ApplicationStatus.APPROVED);
        applicationRepository.save(application);
    }
    
    public byte[] getLicensePdf(Long licenseId, Long vendorId) {
        License license = licenseRepository.findByIdAndVendorId(licenseId, vendorId)
                .orElseThrow(() -> new SecurityException("License not found or access denied."));
        
        VendorProfile profile = vendorProfileRepository.findByUserId(vendorId)
                .orElseThrow(() -> new RuntimeException("Vendor profile not found."));
                
        return pdfGenerationService.generateLicensePdf(license, profile);
    }
    
    private String generateUniqueLicenseNumber() {
        int year = LocalDate.now().getYear();
        long randomNumber = ThreadLocalRandom.current().nextLong(10000, 99999);
        return String.format("FTL-%d-%d", year, randomNumber);
    }
}

