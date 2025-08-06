package com.examly.springapp.service;

import com.examly.springapp.dto.DocumentDTO;
import com.examly.springapp.entity.Application;
import com.examly.springapp.entity.Document;
import com.examly.springapp.repository.ApplicationRepository;
import com.examly.springapp.repository.DocumentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class DocumentService {

    @Autowired
    private DocumentRepository documentRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    public DocumentDTO addDocument(DocumentDTO dto) {
        Document doc = new Document();
        doc.setType(dto.getType());
        doc.setUrl(dto.getUrl());
        doc.setUploadedAt(LocalDateTime.now());

        Optional<Application> applicationOpt = applicationRepository.findById(dto.getApplicationId());
        if (applicationOpt.isEmpty()) {
            throw new RuntimeException("Application not found with ID: " + dto.getApplicationId());
        }
        doc.setApplication(applicationOpt.get());

        Document saved = documentRepository.save(doc);
        return toDTO(saved);
    }

    public List<DocumentDTO> getAllDocuments() {
        return documentRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public List<DocumentDTO> getDocumentsByApplicationId(Long applicationId) {
        return documentRepository.findByApplicationId(applicationId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public DocumentDTO getDocumentById(Long id) {
        Document doc = documentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Document not found with ID: " + id));
        return toDTO(doc);
    }

    public void deleteDocument(Long id) {
        documentRepository.deleteById(id);
    }

    private DocumentDTO toDTO(Document doc) {
        DocumentDTO dto = new DocumentDTO();
        dto.setId(doc.getId());
        dto.setType(doc.getType());
        dto.setUrl(doc.getUrl());
        dto.setUploadedAt(doc.getUploadedAt());
        dto.setApplicationId(doc.getApplication().getId());
        return dto;
    }
}
