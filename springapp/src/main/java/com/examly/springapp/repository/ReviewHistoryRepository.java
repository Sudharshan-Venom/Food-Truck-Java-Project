// src/main/java/com/foodtruck/repository/ReviewHistoryRepository.java
package com.examly.springapp.repository;

import com.examly.springapp.entity.ReviewHistory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReviewHistoryRepository extends JpaRepository<ReviewHistory, Long> {
}