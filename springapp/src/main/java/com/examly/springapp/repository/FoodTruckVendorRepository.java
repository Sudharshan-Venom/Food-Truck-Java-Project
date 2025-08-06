package com.examly.springapp.repository;

import com.examly.springapp.entity.FoodTruckVendor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface FoodTruckVendorRepository extends JpaRepository<FoodTruckVendor, Integer> {
    FoodTruckVendor findByUserId(Long userId);
}
