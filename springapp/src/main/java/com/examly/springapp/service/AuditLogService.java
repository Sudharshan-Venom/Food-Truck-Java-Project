package com.examly.springapp.service;

import com.examly.springapp.entity.AuditLog;
import com.examly.springapp.repository.AuditLogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class AuditLogService {

    @Autowired
    private AuditLogRepository auditLogRepository;

    public AuditLog createAuditLog(AuditLog log) {
        log.setTimestamp(Instant.now());
        return auditLogRepository.save(log);
    }

    public List<AuditLog> getAllLogs() {
        return auditLogRepository.findAll();
    }

    public List<AuditLog> getLogsByUserId(Long userId) {
        return auditLogRepository.findByActorId(userId);
    }

    
    public List<AuditLog> getLogsByAction(String action) {
        return auditLogRepository.findByAction(action);
    }

    public List<AuditLog> getLogsBetween(LocalDateTime start, LocalDateTime end) {
        return auditLogRepository.findByTimestampBetween(start, end);
    }

    public List<AuditLog> getLogsByUserAndModule(Long userId, String module) {
        return auditLogRepository.findByActorIdAndAction(userId, module);
    }

    public List<AuditLog> getLogsByUserActionWithinTime(Long userId, String action, LocalDateTime start, LocalDateTime end) {
        Instant startInstant = start.atZone(java.time.ZoneId.systemDefault()).toInstant();
        Instant endInstant = end.atZone(java.time.ZoneId.systemDefault()).toInstant();
        return auditLogRepository.findByActorIdAndActionAndTimestampBetween(userId, action, startInstant, endInstant);
    }
}
