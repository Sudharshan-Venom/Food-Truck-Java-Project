package com.examly.springapp.service;

import com.examly.springapp.dto.ApplicationDto;
import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.ApplicationStatus;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.ApplicationRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;

    @Autowired
    public ApplicationService(ApplicationRepository applicationRepository, UserRepository userRepository) {
        this.applicationRepository = applicationRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public ApplicationDto submitApplication(Long vendorId, Map<String, Object> applicationData) {
        User vendor = userRepository.findById(vendorId)
                .orElseThrow(() -> new RuntimeException("Vendor not found with id: " + vendorId));

        Application app = new Application();
        app.setVendor(vendor);
        app.setApplicationData(applicationData);
        app.setStatus(ApplicationStatus.SUBMITTED);
        app.setSubmittedAt(Instant.now());
        app.setUpdatedAt(Instant.now());

        Application savedApp = applicationRepository.save(app);
        return convertToDto(savedApp);
    }

    @Transactional(readOnly = true)
    public List<ApplicationDto> getApplicationsForVendor(Long vendorId) {
        return applicationRepository.findByVendorIdOrderBySubmittedAtDesc(vendorId)
                .stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    private ApplicationDto convertToDto(Application app) {
        return new ApplicationDto(
                app.getId(),
                app.getVendor().getId(),
                app.getApplicationData(),
                app.getStatus(),
                app.getSubmittedAt(),
                app.getUpdatedAt()
        );
    }
}