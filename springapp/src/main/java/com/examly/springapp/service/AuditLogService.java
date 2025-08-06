package com.examly.springapp.service;

import com.examly.springapp.entity.AuditLog;
import com.examly.springapp.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AuditLogService {

    @Autowired
    private AuditLogRepository auditLogRepository;

    public AuditLog createAuditLog(AuditLog log) {
        log.setTimestamp(LocalDateTime.now());
        return auditLogRepository.save(log);
    }

    public List<AuditLog> getAllLogs() {
        return auditLogRepository.findAll();
    }

    public List<AuditLog> getLogsByUserId(Long userId) {
        return auditLogRepository.findByUserId(userId);
    }

    public List<AuditLog> getLogsByModule(String module) {
        return auditLogRepository.findByModule(module);
    }

    public List<AuditLog> getLogsByAction(String action) {
        return auditLogRepository.findByAction(action);
    }

    public List<AuditLog> getLogsBetween(LocalDateTime start, LocalDateTime end) {
        return auditLogRepository.findByTimestampBetween(start, end);
    }

    public List<AuditLog> getLogsByUserAndModule(Long userId, String module) {
        return auditLogRepository.findByUserIdAndModule(userId, module);
    }

    public List<AuditLog> getLogsByUserActionWithinTime(Long userId, String action, LocalDateTime start, LocalDateTime end) {
        return auditLogRepository.findByUserActionWithinTime(userId, action, start, end);
    }
}
