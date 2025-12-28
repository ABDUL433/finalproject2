package com.vms.service;

import com.vms.model.Visit;
import com.vms.repository.VisitRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class GateLogService {

    private final VisitRepository visitRepository;

    /* ----------------------------------
       GET GATE LOGS
       (Visitors who entered the gate)
    ---------------------------------- */
     public List<Visit> getGateLogs() {
        return visitRepository.findByStatusInOrderByGateInTimeDesc(
                List.of("ENTERED", "EXITED")
        );
    }
}
