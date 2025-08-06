package com.examly.springapp.controller;

import com.examly.springapp.dto.LicenseDTO;
import com.examly.springapp.service.LicenseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/licenses")
public class LicenseController {

    @Autowired
    private LicenseService licenseService;

    @GetMapping
    public List<LicenseDTO> getAllLicenses() {
        return licenseService.getAllLicenses();
    }

    @GetMapping("/{id}")
    public LicenseDTO getLicenseById(@PathVariable Long id) {
        return licenseService.getLicenseById(id);
    }

    @PostMapping
    public LicenseDTO createLicense(@RequestBody LicenseDTO dto) {
        return licenseService.createLicense(dto);
    }

    @PutMapping("/{id}")
    public LicenseDTO updateLicense(@PathVariable Long id, @RequestBody LicenseDTO dto) {
        return licenseService.updateLicense(id, dto);
    }

    @DeleteMapping("/{id}")
    public void deleteLicense(@PathVariable Long id) {
        licenseService.deleteLicense(id);
    }
}
