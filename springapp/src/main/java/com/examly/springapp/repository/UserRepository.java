package com.examly.springapp.repository;

import com.examly.springapp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.util.Optional;
import java.util.stream.Stream;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByUsername(String username);

    Optional<User> findByVerificationToken(String token);

    Boolean existsByUsername(String username);

    Boolean existsByEmail(String email);
    
    // CORRECTED METHOD NAME: Changed from 'IsVerified' to 'Verified'
    int deleteByVerifiedFalseAndCreatedAtBefore(Instant cutoffDate);

    Stream<User> findByEmail(String email);
}