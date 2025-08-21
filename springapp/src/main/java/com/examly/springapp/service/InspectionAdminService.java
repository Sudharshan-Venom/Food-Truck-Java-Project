package com.examly.springapp.service;

import com.examly.springapp.entity.Inspection;
import com.examly.springapp.repository.InspectionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class InspectionAdminService {

    private final InspectionRepository inspectionRepository;

    @Autowired
    public InspectionAdminService(InspectionRepository inspectionRepository) {
        this.inspectionRepository = inspectionRepository;
    }

    @Transactional(readOnly = true)
    public List<Inspection> findAll() {
        return inspectionRepository.findAll();
    }
    
    @Transactional
    public Inspection save(Inspection inspection) {
        // In a real app, you would add validation here before saving
        return inspectionRepository.save(inspection);
    }

    @Transactional
    public void deleteById(Long id) {
        if (!inspectionRepository.existsById(id)) {
            throw new RuntimeException("Inspection not found with id: " + id);
        }
        inspectionRepository.deleteById(id);
    }
}
