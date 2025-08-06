package com.examly.springapp.repository;

import com.examly.springapp.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findByUserId(Long userId);

    List<AuditLog> findByModule(String module);

    List<AuditLog> findByAction(String action);

    List<AuditLog> findByTimestampBetween(LocalDateTime start, LocalDateTime end);

    List<AuditLog> findByUserIdAndModule(Long userId, String module);

    @Query("SELECT a FROM AuditLog a WHERE a.userId = :userId AND a.action = :action AND a.timestamp BETWEEN :start AND :end")
    List<AuditLog> findByUserActionWithinTime(Long userId, String action, LocalDateTime start, LocalDateTime end);
}
