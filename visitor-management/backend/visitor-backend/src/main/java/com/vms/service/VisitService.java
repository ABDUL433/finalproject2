package com.vms.service;

import com.vms.model.Visit;
import com.vms.model.Visitor;
import com.vms.repository.VisitRepository;
import com.vms.util.OtpGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class VisitService {

    private final VisitRepository visitRepository;
    private final VisitorService visitorService;
    private final EmailService emailService;

    /* 1️⃣ CREATE VISIT */
    public Visit createVisit(String name, String email, String phone, String purpose) {
/*
    if (visitRepository.existsByVisitorEmailAndStatusIn(
            email,
            List.of("PENDING", "APPROVED", "OTP_VERIFIED", "ENTERED")
    )) {
        throw new IllegalStateException("ACTIVE_VISIT_EXISTS");
    }
*/
    Visitor visitor = visitorService.findOrCreateVisitor(name, email, phone);

    Visit visit = new Visit();
    visit.setVisitor(visitor);
    visit.setPurpose(purpose);
    visit.setStatus("PENDING");
    visit.setOtpVerified(false);
    visit.setCreatedAt(LocalDateTime.now());

    return visitRepository.save(visit);
}

    /* 2️⃣ APPROVE VISIT */
    public void approveVisit(Long visitId) {

        Visit visit = visitRepository.findById(visitId)
                .orElseThrow(() -> new RuntimeException("Visit not found"));

        if (!"PENDING".equals(visit.getStatus())) {
            throw new RuntimeException("Visit already processed");
        }

        String otp = OtpGenerator.generateOtp();

        visit.setOtp(otp);
        visit.setOtpVerified(false);
        visit.setStatus("APPROVED");

        visitRepository.save(visit);

        emailService.sendOtpEmail(
                visit.getVisitor().getEmail(),
                otp
        );
    }

    /* 3️⃣ VERIFY OTP */
    public boolean verifyOtp(Long visitId, String otpFromUser) {

        Visit visit = visitRepository.findById(visitId)
                .orElseThrow(() -> new RuntimeException("Visit not found"));

        if (!"APPROVED".equals(visit.getStatus())) {
            return false;
        }

        if (visit.getOtp() == null || !visit.getOtp().equals(otpFromUser)) {
            return false;
        }

        visit.setOtpVerified(true);
        visit.setOtp(null); // 🔒 clear OTP
        visit.setStatus("OTP_VERIFIED");

        visitRepository.save(visit);
        return true;
    }

    /* 4️⃣ GATE IN */
    public String gateIn(Long visitId) {

        Visit visit = visitRepository.findById(visitId)
                .orElseThrow(() -> new RuntimeException("Visit not found"));

        if (!"OTP_VERIFIED".equals(visit.getStatus())) {
            throw new RuntimeException("OTP not verified");
        }

        if (visit.getGateInTime() != null) {
            throw new RuntimeException("Gate IN already done");
        }

        visit.setGateInTime(LocalDateTime.now());
        visit.setStatus("ENTERED");

        visitRepository.save(visit);

        return "✅ Gate IN allowed";
    }

    /* 5️⃣ GATE OUT */
    public String gateOut(Long visitId) {

        Visit visit = visitRepository.findById(visitId)
                .orElseThrow(() -> new RuntimeException("Visit not found"));

        if (!"ENTERED".equals(visit.getStatus())) {
            throw new RuntimeException("Visitor not inside");
        }

        if (visit.getGateOutTime() != null) {
            throw new RuntimeException("Gate OUT already done");
        }

        visit.setGateOutTime(LocalDateTime.now());
        visit.setStatus("EXITED");

        visitRepository.save(visit);

        return "👋 Gate OUT successful";
    }
    public String getStatusByVisitId(Long visitId) {
    Visit visit = visitRepository.findById(visitId)
            .orElseThrow(() -> new RuntimeException("Visit not found"));
    return visit.getStatus();
 }

 public Visit getVisitById(Long visitId) {
    return visitRepository.findById(visitId)
            .orElseThrow(() -> new RuntimeException("Visit not found with id: " + visitId));
}


}
