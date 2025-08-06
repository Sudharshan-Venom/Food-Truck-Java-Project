package com.examly.springapp.repository;

import com.examly.springapp.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByVendorId(Long vendorId);
    List<Application> findByStatus(String status);
}
