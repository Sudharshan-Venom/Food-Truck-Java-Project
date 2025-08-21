package com.examly.springapp.service;

// src/main/java/com/foodtruck/service/ReportingService.java

import com.examly.springapp.entity.Application;
import com.examly.springapp.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.io.ByteArrayOutputStream;
import java.io.PrintWriter;
import java.util.List;

@Service
public class ReportingService {

    private final ApplicationRepository applicationRepository;

    @Autowired
    public ReportingService(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    public byte[] generateApplicationsCsvReport() {
        List<Application> applications = applicationRepository.findAll(); // Or filter as needed
        
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        try (PrintWriter pw = new PrintWriter(baos)) {
            // Write CSV Header
            pw.println("ID,VendorID,VendorUsername,Status,SubmittedAt,UpdatedAt");

            // Write Data Rows
            for (Application app : applications) {
                pw.printf("%d,%d,%s,%s,%s,%s\n",
                    app.getId(),
                    app.getVendor().getId(),
                    app.getVendor().getUsername(),
                    app.getStatus().toString(),
                    app.getSubmittedAt() != null ? app.getSubmittedAt().toString() : "N/A",
                    app.getUpdatedAt() != null ? app.getUpdatedAt().toString() : "N/A"
                );
            }
        }
        
        return baos.toByteArray();
    }
}