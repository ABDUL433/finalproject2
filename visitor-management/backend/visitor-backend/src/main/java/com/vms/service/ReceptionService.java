package com.vms.service;

import com.vms.model.Visit;
import com.vms.repository.VisitRepository;
import com.vms.util.OtpGenerator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ReceptionService {

    private final VisitRepository visitRepository;
    private final EmailService emailService;

    /* ----------------------------------
       1️⃣ GET PENDING VISITS
       (Reception Dashboard)
    ---------------------------------- */
    public List<Visit> getPendingVisits() {
        return visitRepository.findByStatusWithVisitor("PENDING");
    }

    /* ----------------------------------
       2️⃣ APPROVE VISIT
       → Generate OTP
       → Send Email
    ---------------------------------- */
    public void approveVisit(Long visitId) {

        Visit visit = visitRepository.findById(visitId)
                .orElseThrow(() -> new RuntimeException("Visit not found"));

        if (!"PENDING".equals(visit.getStatus())) {
            throw new RuntimeException("Visit already processed");
        }

        // 🔐 Generate OTP
        String otp = OtpGenerator.generateOtp();

        visit.setOtp(otp);
        visit.setOtpVerified(false);
        visit.setStatus("APPROVED");

        visitRepository.save(visit);

        // 📧 Send OTP email
        emailService.sendOtpEmail(
                visit.getVisitor().getEmail(),
                otp
        );
    }

    /* ----------------------------------
       3️⃣ REJECT VISIT
       → NO OTP
       → NO EMAIL
    ---------------------------------- */
    public void rejectVisit(Long visitId) {

        Visit visit = visitRepository.findById(visitId)
                .orElseThrow(() -> new RuntimeException("Visit not found"));

        if (!"PENDING".equals(visit.getStatus())) {
            throw new RuntimeException("Visit already processed");
        }

        visit.setOtp(null);
        visit.setOtpVerified(false);
        visit.setStatus("REJECTED");

        visitRepository.save(visit);
    }
}
