package com.incidenttracker.service;

import com.incidenttracker.dto.CreateIncidentRequest;
import com.incidenttracker.dto.PagedResponse;
import com.incidenttracker.dto.UpdateIncidentRequest;
import com.incidenttracker.model.Incident;
import com.incidenttracker.repository.IncidentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class IncidentService {
    
    private final IncidentRepository incidentRepository;
    
    @Transactional
    public Incident createIncident(CreateIncidentRequest request) {
        Incident incident = new Incident();
        incident.setTitle(request.getTitle());
        incident.setService(request.getService());
        incident.setSeverity(request.getSeverity());
        incident.setStatus(request.getStatus());
        incident.setOwner(request.getOwner());
        incident.setSummary(request.getSummary());
        
        return incidentRepository.save(incident);
    }
    
    @Transactional(readOnly = true)
    public PagedResponse<Incident> getIncidents(
            String search,
            Incident.Severity severity,
            Incident.Status status,
            String service,
            int page,
            int size,
            String sortBy,
            String sortDir
    ) {
        if (sortBy == null || sortBy.isEmpty()) {
            sortBy = "createdAt";
        }
        
        Sort.Direction direction = "asc".equalsIgnoreCase(sortDir) 
            ? Sort.Direction.ASC 
            : Sort.Direction.DESC;
        
        Pageable pageable = PageRequest.of(page, size, Sort.by(direction, sortBy));
        
        Page<Incident> incidentPage = incidentRepository.findIncidentsWithFilters(
            search, severity, status, service, pageable
        );
        
        return new PagedResponse<>(
            incidentPage.getContent(),
            incidentPage.getNumber(),
            incidentPage.getSize(),
            incidentPage.getTotalElements(),
            incidentPage.getTotalPages(),
            incidentPage.isFirst(),
            incidentPage.isLast()
        );
    }
    
    @Transactional(readOnly = true)
    public Incident getIncidentById(UUID id) {
        return incidentRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Incident not found with id: " + id));
    }
    
    @Transactional
    public Incident updateIncident(UUID id, UpdateIncidentRequest request) {
        Incident incident = getIncidentById(id);
        
        if (request.getTitle() != null) {
            incident.setTitle(request.getTitle());
        }
        if (request.getService() != null) {
            incident.setService(request.getService());
        }
        if (request.getSeverity() != null) {
            incident.setSeverity(request.getSeverity());
        }
        if (request.getStatus() != null) {
            incident.setStatus(request.getStatus());
        }
        if (request.getOwner() != null) {
            incident.setOwner(request.getOwner());
        }
        if (request.getSummary() != null) {
            incident.setSummary(request.getSummary());
        }
        
        return incidentRepository.save(incident);
    }
}
