package com.examly.springapp.dto;


import java.util.List;

// This will be the response object after a successful login
public record JwtResponse(
    String token,
    Long id,
    String username,
    String email,
    List<String> roles
) {}