package com.vms.service;
import com.vms.model.Visit;
import com.vms.repository.VisitRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import lombok.*;



@Service
@RequiredArgsConstructor
public class GateService {

    private final VisitRepository visitRepository;

    // 🔵 GATE IN
    public String gateIn(Long visitId) {

        Visit visit = visitRepository.findById(visitId)
                .orElseThrow(() -> new RuntimeException("Visit not found"));

        if (!"OTP_VERIFIED".equals(visit.getStatus())) {
            throw new RuntimeException("Visitor not allowed to enter");
        }

        visit.setGateInTime(LocalDateTime.now());
        visit.setStatus("ENTERED");

        visitRepository.save(visit);

        return "✅ Gate IN recorded";
    }

    // 🔴 GATE OUT
    public String gateOut(Long visitId) {

        Visit visit = visitRepository.findById(visitId)
                .orElseThrow(() -> new RuntimeException("Visit not found"));

        if (!"ENTERED".equals(visit.getStatus())) {
            throw new RuntimeException("Visitor not inside campus");
        }

        visit.setGateOutTime(LocalDateTime.now());
        visit.setStatus("EXITED");

        visitRepository.save(visit);

        return "✅ Gate OUT recorded";
    }
}
