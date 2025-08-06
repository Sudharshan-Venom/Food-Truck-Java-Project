package com.examly.springapp.repository;

import com.examly.springapp.entity.License;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LicenseRepository extends JpaRepository<License, Long> {
    License findByLicenseNumber(String licenseNumber);
}
