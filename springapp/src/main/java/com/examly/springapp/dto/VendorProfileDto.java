package com.examly.springapp.dto;


/**
 * A Data Transfer Object for the VendorProfile entity.
 * Used for creating, updating, and viewing vendor profiles.
 */
public record VendorProfileDto(
    Long id,
    Long userId,
    String name,
    String cuisineSpecialties,
    String operatingRegion,
    String menuHighlights,
    String phoneNumber
) {}