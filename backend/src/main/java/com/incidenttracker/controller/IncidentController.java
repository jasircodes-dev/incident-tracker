package com.incidenttracker.controller;

import com.incidenttracker.dto.CreateIncidentRequest;
import com.incidenttracker.dto.PagedResponse;
import com.incidenttracker.dto.UpdateIncidentRequest;
import com.incidenttracker.model.Incident;
import com.incidenttracker.service.IncidentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/incidents")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class IncidentController {
    
    private final IncidentService incidentService;
    
    @PostMapping
    public ResponseEntity<Incident> createIncident(@Valid @RequestBody CreateIncidentRequest request) {
        Incident incident = incidentService.createIncident(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(incident);
    }
    
    @GetMapping
    public ResponseEntity<PagedResponse<Incident>> getIncidents(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) Incident.Severity severity,
            @RequestParam(required = false) Incident.Status status,
            @RequestParam(required = false) String service,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir
    ) {
        PagedResponse<Incident> response = incidentService.getIncidents(
            search, severity, status, service, page, size, sortBy, sortDir
        );
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Incident> getIncidentById(@PathVariable UUID id) {
        Incident incident = incidentService.getIncidentById(id);
        return ResponseEntity.ok(incident);
    }
    
    @PatchMapping("/{id}")
    public ResponseEntity<Incident> updateIncident(
            @PathVariable UUID id,
            @Valid @RequestBody UpdateIncidentRequest request
    ) {
        Incident incident = incidentService.updateIncident(id, request);
        return ResponseEntity.ok(incident);
    }
    
    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> handleException(RuntimeException e) {
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
    }
}
