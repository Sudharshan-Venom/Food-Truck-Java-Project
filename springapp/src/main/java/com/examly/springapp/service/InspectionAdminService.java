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

    /**
     * Finds all inspections in the system.
     * @return A list of all inspections.
     */
    @Transactional(readOnly = true)
    public List<Inspection> findAll() {
        return inspectionRepository.findAll();
    }
    
    /**
     * Saves a new inspection. In a real application, you would add more
     * validation here before saving.
     * @param inspection The inspection entity to save.
     * @return The saved inspection entity.
     */
    @Transactional
    public Inspection save(Inspection inspection) {
        // You could add validation here to ensure the application and inspector exist
        return inspectionRepository.save(inspection);
    }

    /**
     * Deletes an inspection by its ID.
     * @param id The ID of the inspection to delete.
     */
    @Transactional
    public void deleteById(Long id) {
        if (!inspectionRepository.existsById(id)) {
            throw new RuntimeException("Inspection not found with id: " + id);
        }
        inspectionRepository.deleteById(id);
    }
}