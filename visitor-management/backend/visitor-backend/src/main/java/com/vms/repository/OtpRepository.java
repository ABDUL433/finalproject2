package com.vms.repository;

import com.vms.model.EmailOtp;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OtpRepository extends JpaRepository<EmailOtp, Long> {

    Optional<EmailOtp> findTopByEmailOrderByExpiryTimeDesc(String email);

    Optional<EmailOtp> findByEmailAndOtpAndVerifiedFalse(String email, String otp);

    void deleteByEmail(String email);
}


