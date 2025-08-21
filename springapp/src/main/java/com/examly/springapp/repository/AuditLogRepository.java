package com.examly.springapp.repository;

import com.examly.springapp.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.time.LocalDateTime;
import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findByActorId(Long userId);


    List<AuditLog> findByAction(String action);

    List<AuditLog> findByTimestampBetween(LocalDateTime start, LocalDateTime end);

    List<AuditLog> findByActorIdAndAction(Long userId, String module);

        List<AuditLog> findByTimestampBefore(Instant cutoffDate);

    @Query("SELECT a FROM AuditLog a WHERE a.actor.id = :actorId AND a.action = :action AND a.timestamp BETWEEN :start AND :end")
    List<AuditLog> findByActorIdAndActionAndTimestampBetween(
            @Param("actorId") Long actorId,
            @Param("action") String action,
            @Param("start") Instant start,
            @Param("end") Instant end
    );
}
