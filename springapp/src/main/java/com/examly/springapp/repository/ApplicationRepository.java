package com.examly.springapp.repository;

import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.ApplicationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByStatus(ApplicationStatus status);

    List<Application> findByStatusIn(List<ApplicationStatus> statuses);

    Optional<Application> findByVendorIdAndStatus(Long vendorId, ApplicationStatus status);

    List<Application> findByVendorId(Long vendorId);
}