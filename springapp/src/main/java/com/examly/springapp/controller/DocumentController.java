package com.examly.springapp.controller;

import com.examly.springapp.dto.DocumentDTO;
import com.examly.springapp.service.DocumentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    private DocumentService documentService;

    @PostMapping
    public DocumentDTO uploadDocument(@RequestBody DocumentDTO dto) {
        return documentService.addDocument(dto);
    }

    @GetMapping
    public List<DocumentDTO> getAllDocuments() {
        return documentService.getAllDocuments();
    }

    @GetMapping("/{id}")
    public DocumentDTO getDocumentById(@PathVariable Long id) {
        return documentService.getDocumentById(id);
    }

    @GetMapping("/application/{applicationId}")
    public List<DocumentDTO> getDocumentsByApplication(@PathVariable Long applicationId) {
        return documentService.getDocumentsByApplicationId(applicationId);
    }

    @DeleteMapping("/{id}")
    public void deleteDocument(@PathVariable Long id) {
        documentService.deleteDocument(id);
    }
}
