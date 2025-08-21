// src/main/java/com/foodtruck/service/VendorProfileService.java
package com.examly.springapp.service;

import com.examly.springapp.dto.VendorProfileDto;
import com.examly.springapp.entity.User;
import com.examly.springapp.entity.VendorProfile;
import com.examly.springapp.repository.UserRepository;
import com.examly.springapp.repository.VendorProfileRepository;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VendorProfileService {

    private final VendorProfileRepository vendorProfileRepository;
    private final UserRepository userRepository;

    public VendorProfileService(VendorProfileRepository vendorProfileRepository, UserRepository userRepository) {
        this.vendorProfileRepository = vendorProfileRepository;
        this.userRepository = userRepository;
    }

    @Transactional(readOnly = true)
    public VendorProfileDto getProfileByUserId(Long userId) {
        return vendorProfileRepository.findByUserId(userId)
                .map(this::convertToDto)
                .orElse(null); // Return null or throw an exception if no profile exists
    }

    @Transactional
    public VendorProfileDto createOrUpdateProfile(Long userId, VendorProfileDto profileDto) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UsernameNotFoundException("User not found with id: " + userId));

        VendorProfile profile = vendorProfileRepository.findByUserId(userId)
                .orElse(new VendorProfile());

        profile.setUser(user);
        profile.setName(profileDto.name());
        profile.setCuisineSpecialties(profileDto.cuisineSpecialties());
        profile.setOperatingRegion(profileDto.operatingRegion());
        profile.setMenuHighlights(profileDto.menuHighlights());
        profile.setPhoneNumber(profileDto.phoneNumber());

        VendorProfile savedProfile = vendorProfileRepository.save(profile);
        return convertToDto(savedProfile);
    }
    
    private VendorProfileDto convertToDto(VendorProfile profile) {
        return new VendorProfileDto(
            profile.getId(),
            profile.getUser().getId(),
            profile.getName(),
            profile.getCuisineSpecialties(),
            profile.getOperatingRegion(),
            profile.getMenuHighlights(),
            profile.getPhoneNumber()
        );
    }
}