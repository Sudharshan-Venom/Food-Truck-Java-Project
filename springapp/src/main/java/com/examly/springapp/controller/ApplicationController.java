package com.examly.springapp.controller;

import com.examly.springapp.dto.ApplicationDTO;
import com.examly.springapp.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping("/add")
    public ApplicationDTO create(@RequestBody ApplicationDTO dto) {
        return applicationService.createApplication(dto);
    }

    @GetMapping("/vendor/{vendorId}")
    public List<ApplicationDTO> getByVendor(@PathVariable Long vendorId) {
        return applicationService.getApplicationsByVendorId(vendorId);
    }

    @GetMapping("/status/{status}")
    public List<ApplicationDTO> getByStatus(@PathVariable String status) {
        return applicationService.getApplicationsByStatus(status);
    }

    @GetMapping("/{id}")
    public ApplicationDTO getById(@PathVariable Long id) {
        return applicationService.getApplicationById(id);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        applicationService.deleteApplication(id);
    }
}
