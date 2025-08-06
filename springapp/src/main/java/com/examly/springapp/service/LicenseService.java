package com.examly.springapp.service;

import com.examly.springapp.dto.LicenseDTO;
import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.License;
import com.examly.springapp.repository.ApplicationRepository;
import com.examly.springapp.repository.LicenseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class LicenseService {

    @Autowired
    private LicenseRepository licenseRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    public List<LicenseDTO> getAllLicenses() {
        return licenseRepository.findAll().stream().map(this::convertToDTO).collect(Collectors.toList());
    }

    public LicenseDTO getLicenseById(Long id) {
        License license = licenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("License not found"));
        return convertToDTO(license);
    }

    public LicenseDTO createLicense(LicenseDTO dto) {
        License license = convertToEntity(dto);
        return convertToDTO(licenseRepository.save(license));
    }

    public LicenseDTO updateLicense(Long id, LicenseDTO dto) {
        License license = licenseRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("License not found"));

        license.setLicenseNumber(dto.getLicenseNumber());
        license.setIssuedDate(dto.getIssuedDate());
        license.setValidTill(dto.getValidTill());
        license.setPdfUrl(dto.getPdfUrl());
        license.setRevoked(dto.isRevoked());
        license.setRevokedReason(dto.getRevokedReason());

        if (dto.getApplicationId() != null) {
            Application app = applicationRepository.findById(dto.getApplicationId())
                    .orElseThrow(() -> new RuntimeException("Application not found"));
            license.setApplication(app);
        }

        return convertToDTO(licenseRepository.save(license));
    }

    public void deleteLicense(Long id) {
        licenseRepository.deleteById(id);
    }

// --- Helper Methods ---
private LicenseDTO convertToDTO(License license) {
LicenseDTO dto = new LicenseDTO();
dto.setId(license.getId());
dto.setLicenseNumber(license.getLicenseNumber());
dto.setIssuedDate(license.getIssuedDate());
dto.setValidTill(license.getValidTill());
dto.setPdfUrl(license.getPdfUrl());
dto.setRevoked(license.isRevoked());
dto.setRevokedReason(license.getRevokedReason());

if (license.getApplication() != null) {
dto.setApplicationId(license.getApplication().getId());
}

return dto;
}

private License convertToEntity(LicenseDTO dto) {
License license = new License();
license.setLicenseNumber(dto.getLicenseNumber());
license.setIssuedDate(dto.getIssuedDate());
license.setValidTill(dto.getValidTill());
license.setPdfUrl(dto.getPdfUrl());
license.setRevoked(dto.isRevoked());
license.setRevokedReason(dto.getRevokedReason());

if (dto.getApplicationId() != null) {
Application app = applicationRepository.findById(dto.getApplicationId())
.orElseThrow(() -> new RuntimeException("Application not found"));
license.setApplication(app);
}

return license;
}
}