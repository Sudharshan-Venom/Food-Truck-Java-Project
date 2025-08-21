package com.examly.springapp.controller;

import com.examly.springapp.entity.AuditLog;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.AuditLogRepository;
import com.examly.springapp.service.SuperAdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Set;

@RestController
@RequestMapping("/api/super-admin")
@PreAuthorize("hasRole('SUPER_ADMIN')")
@CrossOrigin(origins = "http://localhost:8081")

public class SuperAdminController {

    private final AuditLogRepository auditLogRepository;
    private final SuperAdminService superAdminService;

    @Autowired
    public SuperAdminController(AuditLogRepository auditLogRepository, SuperAdminService superAdminService) {
        this.auditLogRepository = auditLogRepository;
        this.superAdminService = superAdminService;
    }

    // === Audit Log Endpoint ===
    @GetMapping("/audit-logs")
    public ResponseEntity<Page<AuditLog>> getAuditLogs(
        @PageableDefault(sort = "timestamp", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(auditLogRepository.findAll(pageable));
    }

    // === User Management Endpoints ===
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(superAdminService.findAllUsers());
    }

    @PutMapping("/users/{userId}/roles")
    public ResponseEntity<User> updateUserRoles(@PathVariable Long userId, @RequestBody Set<String> roles) {
        return ResponseEntity.ok(superAdminService.updateUserRoles(userId, roles));
    }

    @DeleteMapping("/users/{userId}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long userId) {
        superAdminService.deleteUser(userId);
        return ResponseEntity.noContent().build();
    }
}