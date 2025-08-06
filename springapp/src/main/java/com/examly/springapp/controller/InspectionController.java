package com.examly.springapp.controller;

import com.examly.springapp.dto.InspectionDTO;
import com.examly.springapp.service.InspectionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inspections")
public class InspectionController {

    @Autowired
    private InspectionService inspectionService;

    @PostMapping
    public InspectionDTO createInspection(@RequestBody InspectionDTO dto) {
        return inspectionService.createInspection(dto);
    }

    @GetMapping
    public List<InspectionDTO> getAllInspections() {
        return inspectionService.getAllInspections();
    }

    @GetMapping("/{id}")
    public InspectionDTO getInspectionById(@PathVariable Long id) {
        return inspectionService.getInspectionById(id);
    }

    @DeleteMapping("/{id}")
    public void deleteInspection(@PathVariable Long id) {
        inspectionService.deleteInspection(id);
    }
}
