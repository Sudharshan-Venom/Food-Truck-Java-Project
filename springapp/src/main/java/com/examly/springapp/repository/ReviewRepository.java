package com.examly.springapp.repository;

import com.examly.springapp.entity.ReviewHistory;
import com.examly.springapp.entity.ApplicationStatus;
import com.examly.springapp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<ReviewHistory, Long> {
    List<ReviewHistory> findByApplication(ApplicationStatus application);
    List<ReviewHistory> findByReviewer(User reviewer);
}
