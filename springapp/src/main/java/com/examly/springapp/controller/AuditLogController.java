package com.examly.springapp.controller;

import com.examly.springapp.entity.AuditLog;
import com.examly.springapp.service.AuditLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/auditlogs")
public class AuditLogController {

    @Autowired
    private AuditLogService auditLogService;

    @PostMapping
    public AuditLog createLog(@RequestBody AuditLog log) {
        return auditLogService.createAuditLog(log);
    }

    @GetMapping
    public List<AuditLog> getAllLogs() {
        return auditLogService.getAllLogs();
    }

    @GetMapping("/user/{userId}")
    public List<AuditLog> getByUserId(@PathVariable Long userId) {
        return auditLogService.getLogsByUserId(userId);
    }

    @GetMapping("/module/{module}")
    public List<AuditLog> getByModule(@PathVariable String module) {
        return auditLogService.getLogsByModule(module);
    }

    @GetMapping("/action/{action}")
    public List<AuditLog> getByAction(@PathVariable String action) {
        return auditLogService.getLogsByAction(action);
    }

    @GetMapping("/time-range")
    public List<AuditLog> getByTimeRange(@RequestParam String start, @RequestParam String end) {
        return auditLogService.getLogsBetween(LocalDateTime.parse(start), LocalDateTime.parse(end));
    }

    @GetMapping("/user/{userId}/module/{module}")
    public List<AuditLog> getByUserAndModule(@PathVariable Long userId, @PathVariable String module) {
        return auditLogService.getLogsByUserAndModule(userId, module);
    }

    @GetMapping("/user/{userId}/action/{action}")
    public List<AuditLog> getByUserActionWithinTime(@PathVariable Long userId,
                                                    @PathVariable String action,
                                                    @RequestParam String start,
                                                    @RequestParam String end) {
        return auditLogService.getLogsByUserActionWithinTime(userId, action, LocalDateTime.parse(start), LocalDateTime.parse(end));
    }
}
