package com.incidenttracker.config;

import com.incidenttracker.model.Incident;
import com.incidenttracker.repository.IncidentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Configuration
@RequiredArgsConstructor
public class DataSeeder {
    
    private final IncidentRepository incidentRepository;
    
    private static final String[] SERVICES = {
        "Auth", "Payment", "Backend", "Frontend", "Database", 
        "API Gateway", "UI Service", "Notifications", "Analytics",
        "Billing", "Checkout", "Search", "Recommendations"
    };
    
    private static final String[] OWNERS = {
        "john@team", "sarah@team", "mike@team", "emily@team", "david@team",
        "jane@team", "alex@team", "lisa@team", null
    };
    
    private static final String[] TITLE_PREFIXES = {
        "Login Failure", "API Timeout", "Database Issue", "UI Bug on Dashboard",
        "Payment Declined", "Server Crash", "Memory Leak", "Slow Response",
        "Connection Timeout", "Service Degradation", "Data Inconsistency",
        "Authentication Error", "Performance Issue", "High Latency"
    };
    
    @Bean
    public CommandLineRunner seedDatabase() {
        return args -> {
            if (incidentRepository.count() == 0) {
                List<Incident> incidents = new ArrayList<>();
                Random random = new Random();
                
                for (int i = 0; i < 200; i++) {
                    Incident incident = new Incident();
                    
                    String service = SERVICES[random.nextInt(SERVICES.length)];
                    String titlePrefix = TITLE_PREFIXES[random.nextInt(TITLE_PREFIXES.length)];
                    
                    incident.setTitle(titlePrefix + " in " + service);
                    incident.setService(service);
                    incident.setSeverity(Incident.Severity.values()[random.nextInt(4)]);
                    incident.setStatus(Incident.Status.values()[random.nextInt(3)]);
                    incident.setOwner(OWNERS[random.nextInt(OWNERS.length)]);
                    
                    if (random.nextBoolean()) {
                        incident.setSummary(generateSummary(service, titlePrefix));
                    }
                    
                    incidents.add(incident);
                }
                
                incidentRepository.saveAll(incidents);
                System.out.println("✓ Database seeded with 200 incidents");
            }
        };
    }
    
    private String generateSummary(String service, String issue) {
        return String.format(
            "Incident detected in %s service. Issue: %s. " +
            "Impact: Users experiencing service disruption. " +
            "Investigation ongoing to identify root cause.",
            service, issue
        );
    }
}
