package com.vms.controller;

import com.vms.dto.OtpVerifyRequest;   // ✅ THIS IMPORT
import com.vms.service.VisitService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/otp")
@RequiredArgsConstructor
public class OtpController {

    private final VisitService visitService;

    @PostMapping("/verify")
    public ResponseEntity<?> verifyOtp(@RequestBody OtpVerifyRequest request) {

        System.out.println("VERIFY OTP HIT");
        System.out.println("VisitId = " + request.getVisitId());
        System.out.println("OTP = " + request.getOtp());

        boolean verified = visitService.verifyOtp(
                request.getVisitId(),
                request.getOtp()
        );

        if (!verified) {
            return ResponseEntity.badRequest().body("Invalid OTP");
        }

        return ResponseEntity.ok("OTP verified");
    }
}
