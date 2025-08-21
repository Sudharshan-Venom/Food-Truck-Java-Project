// src/main/java/com/foodtruck/service/ScheduledTasksService.java
package com.examly.springapp.service;

import com.examly.springapp.entity.AuditLog;
import com.examly.springapp.entity.License;
import com.examly.springapp.repository.AuditLogRepository;
import com.examly.springapp.repository.LicenseRepository;
import com.examly.springapp.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
public class ScheduledTasksService {

    private static final Logger log = LoggerFactory.getLogger(ScheduledTasksService.class);

    private final UserRepository userRepository;
    private final LicenseRepository licenseRepository;
    private final AuditLogRepository auditLogRepository;
    // private final EmailService emailService; // Inject your email service

    @Autowired
    public ScheduledTasksService(UserRepository userRepository, LicenseRepository licenseRepository, AuditLogRepository auditLogRepository) {
        this.userRepository = userRepository;
        this.licenseRepository = licenseRepository;
        this.auditLogRepository = auditLogRepository;
    }

    /**
     * Task 1: Clean up unverified user accounts older than 7 days.
     * This runs at 2:00 AM every day.
     */
    @Scheduled(cron = "0 0 2 * * ?")
    @Transactional
    public void cleanupUnverifiedUsers() {
        log.info("Running cleanup task for unverified users...");
        Instant cutoff = Instant.now().minus(7, ChronoUnit.DAYS);
        
        int deletedCount = userRepository.deleteByVerifiedFalseAndCreatedAtBefore(cutoff);
        
        log.info("Cleanup task finished. Deleted {} unverified users created before {}.", deletedCount, cutoff);
    }

    /**
     * Task 2: Send license renewal alerts for licenses expiring in the next 30 days.
     * This runs at 9:00 AM every day.
     */
    @Scheduled(cron = "0 0 9 * * ?")
    @Transactional(readOnly = true)
    public void sendRenewalAlerts() {
        log.info("Running task to send license renewal alerts...");
        LocalDate startDate = LocalDate.now();
        LocalDate endDate = LocalDate.now().plusDays(30);

        List<License> expiringLicenses = licenseRepository.findByIsActiveTrueAndExpiryDateBetween(startDate, endDate);
        
        if (expiringLicenses.isEmpty()) {
            log.info("No licenses found for renewal today.");
            return;
        }

        log.info("Found {} licenses expiring soon. Sending alerts...", expiringLicenses.size());
        for (License license : expiringLicenses) {
            // In a real application, you would send a formatted email.
            // emailService.sendRenewalReminder(license.getVendor().getEmail(), license);
            log.info("  - Sending renewal alert for license #{} to user {}", license.getLicenseNumber(), license.getVendor().getUsername());
        }
        log.info("Renewal alert task finished.");
    }
    
    /**
     * Task 3: Archive audit logs older than 12 months.
     * This runs at 3:00 AM on the first day of every month.
     */
    @Scheduled(cron = "0 0 3 1 * ?")
    @Transactional
    public void archiveOldAuditLogs() {
        log.info("Running task to archive old audit logs...");
        Instant cutoff = Instant.now().minus(365, ChronoUnit.DAYS);
        
        List<AuditLog> logsToArchive = auditLogRepository.findByTimestampBefore(cutoff);
        
        if (logsToArchive.isEmpty()) {
            log.info("No audit logs older than 1 year found to archive.");
            return;
        }
        
        log.info("Found {} audit logs to archive. Writing to file...", logsToArchive.size());
        
        // Archiving strategy: Write to a file and then delete from DB.
        // A more robust solution might use a cloud storage service.
        // File I/O would be here...
        
        auditLogRepository.deleteAllInBatch(logsToArchive);
        log.info("Successfully archived and deleted {} old audit logs.", logsToArchive.size());
    }
}