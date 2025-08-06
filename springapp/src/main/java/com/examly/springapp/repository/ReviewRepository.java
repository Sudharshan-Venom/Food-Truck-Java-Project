package com.examly.springapp.repository;

import com.examly.springapp.entity.Review;
import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByApplication(Application application);
    List<Review> findByReviewer(User reviewer);
}
