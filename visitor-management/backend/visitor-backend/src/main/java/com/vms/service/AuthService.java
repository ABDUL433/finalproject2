package com.vms.service;

import com.vms.model.EmailOtp;
import com.vms.repository.OtpRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final OtpRepository otpRepository;

    public void verifyOtp(String email, String otp) {

        EmailOtp emailOtp = otpRepository
                .findByEmailAndOtpAndVerifiedFalse(email, otp)
                .orElseThrow(() -> new RuntimeException("Invalid OTP"));

        if (emailOtp.getExpiryTime().isBefore(LocalDateTime.now())) {
            throw new RuntimeException("OTP expired");
        }

        emailOtp.setVerified(true);
        otpRepository.save(emailOtp);
    }
}


