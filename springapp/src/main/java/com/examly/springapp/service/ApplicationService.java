package com.examly.springapp.service;

import com.examly.springapp.dto.ApplicationDTO;
import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.ApplicationRepository;
import com.examly.springapp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    public ApplicationDTO createApplication(ApplicationDTO dto) {
        Application application = new Application();
        application.setStatus(dto.getStatus());
        application.setSubmittedAt(dto.getSubmittedAt());

        Optional<User> vendorOpt = userRepository.findById(dto.getVendorId());
        vendorOpt.ifPresent(application::setVendor);

        Application saved = applicationRepository.save(application);
        dto.setId(saved.getId());
        return dto;
    }

    public List<ApplicationDTO> getApplicationsByVendorId(Long vendorId) {
        return applicationRepository.findByVendorId(vendorId)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public List<ApplicationDTO> getApplicationsByStatus(String status) {
        return applicationRepository.findByStatus(status)
                .stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public ApplicationDTO getApplicationById(Long id) {
        return applicationRepository.findById(id)
                .map(this::mapToDTO)
                .orElse(null);
    }

    public void deleteApplication(Long id) {
        applicationRepository.deleteById(id);
    }

    private ApplicationDTO mapToDTO(Application app) {
        ApplicationDTO dto = new ApplicationDTO();
        dto.setId(app.getId());
        dto.setStatus(app.getStatus());
        dto.setSubmittedAt(app.getSubmittedAt());
        dto.setVendorId(app.getVendor().getId());
        return dto;
    }
}
