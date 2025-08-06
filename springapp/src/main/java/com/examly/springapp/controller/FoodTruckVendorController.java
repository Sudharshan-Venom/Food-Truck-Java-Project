package com.examly.springapp.controller;

import com.examly.springapp.dto.FoodTruckVendorDTO;
import com.examly.springapp.service.FoodTruckVendorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vendors")
public class FoodTruckVendorController {

    @Autowired
    private FoodTruckVendorService vendorService;

    @PostMapping
    public FoodTruckVendorDTO createVendor(@RequestBody FoodTruckVendorDTO vendorDTO) {
        return vendorService.createVendor(vendorDTO);
    }

    @GetMapping
    public List<FoodTruckVendorDTO> getAllVendors() {
        return vendorService.getAllVendors();
    }

    @GetMapping("/{id}")
    public FoodTruckVendorDTO getVendorById(@PathVariable int id) {
        return vendorService.getVendorById(id);
    }

    @PutMapping("/{id}")
    public FoodTruckVendorDTO updateVendor(@PathVariable int id, @RequestBody FoodTruckVendorDTO vendorDTO) {
        return vendorService.updateVendor(id, vendorDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteVendor(@PathVariable int id) {
        vendorService.deleteVendor(id);
    }
}
