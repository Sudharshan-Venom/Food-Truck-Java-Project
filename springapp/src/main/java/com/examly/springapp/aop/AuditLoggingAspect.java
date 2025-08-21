package com.examly.springapp.aop;

import com.examly.springapp.entity.AuditLog;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.AuditLogRepository;
import com.examly.springapp.security.services.UserDetailsImpl;
import jakarta.servlet.http.HttpServletRequest;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.time.Instant;
import java.util.Objects;

@Aspect
@Component
public class AuditLoggingAspect {

    private final AuditLogRepository auditLogRepository;

    @Autowired
    public AuditLoggingAspect(AuditLogRepository auditLogRepository) {
        this.auditLogRepository = auditLogRepository;
    }

    // --- THIS IS THE LINE TO FIX ---
    @Around("@annotation(com.examly.springapp.aop.Loggable)")
    public Object logAction(ProceedingJoinPoint joinPoint) throws Throwable {
        Object result = joinPoint.proceed();

        try {
            AuditLog log = new AuditLog();
            log.setTimestamp(Instant.now());

            HttpServletRequest request = ((ServletRequestAttributes) Objects.requireNonNull(RequestContextHolder.getRequestAttributes())).getRequest();
            log.setIpAddress(request.getRemoteAddr());

            UserDetailsImpl userDetails = (UserDetailsImpl) SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            User actor = new User();
            actor.setId(userDetails.getId());
            log.setActor(actor);

            MethodSignature signature = (MethodSignature) joinPoint.getSignature();
            log.setAction(signature.getMethod().getAnnotation(Loggable.class).action());

            Object[] args = joinPoint.getArgs();
            String[] paramNames = signature.getParameterNames();
            StringBuilder details = new StringBuilder();
            for (int i = 0; i < args.length; i++) {
                details.append(paramNames[i]).append("=").append(args[i].toString()).append("; ");
            }
            log.setDetails(details.toString());

            auditLogRepository.save(log);
        } catch (Exception e) {
            System.err.println("Error while creating audit log: " + e.getMessage());
        }

        return result;
    }
}