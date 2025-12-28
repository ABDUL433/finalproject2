package com.vms.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "visits")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Visit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "visitor_id")
    private Visitor visitor;

    private String otp;

    private boolean otpVerified;

    private String status; // PENDING, APPROVED, OTP_VERIFIED, ENTERED, EXITED

    private String purpose;

    private LocalDateTime createdAt;

    private LocalDateTime gateInTime;
    private LocalDateTime gateOutTime;
}
