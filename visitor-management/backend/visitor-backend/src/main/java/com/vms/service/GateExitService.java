package com.vms.service;

import com.vms.model.Visit;
import com.vms.repository.VisitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class GateExitService {

    private final VisitRepository visitRepository;

    public String verifyExit(String email) {

        Visit visit = visitRepository
                .findTopByVisitorEmailOrderByCreatedAtDesc(email)
                .orElseThrow(() -> new RuntimeException("No visit found"));

        if (!"ENTERED".equals(visit.getStatus())) {
            throw new RuntimeException("Visitor has not entered yet");
        }

        if (visit.getGateOutTime() != null) {
            throw new RuntimeException("Visitor already exited");
        }

        visit.setGateOutTime(LocalDateTime.now());
        visit.setStatus("EXITED");
        visitRepository.save(visit);

        return "Gate exit recorded successfully";
    }
}
