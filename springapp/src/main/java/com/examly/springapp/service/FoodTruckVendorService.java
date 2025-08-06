package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.dto.FoodTruckVendorDTO;
import com.examly.springapp.entity.FoodTruckVendor;
import com.examly.springapp.entity.User;
import com.examly.springapp.repository.FoodTruckVendorRepository;
import com.examly.springapp.repository.UserRepository;

@Service
public class FoodTruckVendorService {

    @Autowired
    private FoodTruckVendorRepository vendorRepository;

    @Autowired
    private UserRepository userRepository;

    public FoodTruckVendorDTO createVendor(FoodTruckVendorDTO dto) {
        FoodTruckVendor vendor = new FoodTruckVendor();
        copyDtoToEntity(dto, vendor);
        vendorRepository.save(vendor);
        return copyEntityToDto(vendor);
    }

    public List<FoodTruckVendorDTO> getAllVendors() {
        return vendorRepository.findAll()
            .stream()
            .map(this::copyEntityToDto)
            .collect(Collectors.toList());
    }

    public FoodTruckVendorDTO getVendorById(int id) {
        Optional<FoodTruckVendor> optional = vendorRepository.findById(id);
        return optional.map(this::copyEntityToDto).orElse(null);
    }

    public FoodTruckVendorDTO updateVendor(int id, FoodTruckVendorDTO dto) {
        Optional<FoodTruckVendor> optional = vendorRepository.findById(id);
        if (optional.isPresent()) {
            FoodTruckVendor vendor = optional.get();
            copyDtoToEntity(dto, vendor);
            vendorRepository.save(vendor);
            return copyEntityToDto(vendor);
        }
        return null;
    }

    public void deleteVendor(int id) {
        vendorRepository.deleteById(id);
    }

    // --- Helpers ---
    private FoodTruckVendorDTO copyEntityToDto(FoodTruckVendor vendor) {
        FoodTruckVendorDTO dto = new FoodTruckVendorDTO();
        dto.setId(vendor.getId());
        dto.setName(vendor.getName());
        dto.setCuisineSpecialties(vendor.getCuisineSpecialties());
        dto.setOperatingRegion(vendor.getOperatingRegion());
        dto.setMenuHighlights(vendor.getMenuHighlights());
        dto.setPhoneNumber(vendor.getPhoneNumber());
        if (vendor.getUser() != null) {
            dto.setUserId(vendor.getUser().getId());
        }
        return dto;
    }
    

private void copyDtoToEntity(FoodTruckVendorDTO dto, FoodTruckVendor vendor) {
vendor.setName(dto.getName());
vendor.setCuisineSpecialties(dto.getCuisineSpecialties());
vendor.setOperatingRegion(dto.getOperatingRegion());
vendor.setMenuHighlights(dto.getMenuHighlights());
vendor.setPhoneNumber(dto.getPhoneNumber());

if (dto.getUserId() != null) {
Optional<User> user = userRepository.findById(dto.getUserId());
user.ifPresent(vendor::setUser);
}
}
}