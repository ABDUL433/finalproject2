package com.vms.controller;

import com.vms.dto.VisitRequest;   // ✅ REQUIRED
import com.vms.model.Visit;
import com.vms.service.VisitService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/visit")
@RequiredArgsConstructor
public class VisitController {

    private final VisitService visitService;

    // REGISTER VISIT
    @PostMapping("/register")
    public Visit register(@RequestBody VisitRequest request) {
        return visitService.createVisit(
                request.getName(),
                request.getEmail(),
                request.getPhone(),
                request.getPurpose()
        );
    }

    // CHECK STATUS (Wait-for-Approval page)
    @GetMapping("/status/{visitId}")
    public Map<String, String> getStatus(@PathVariable Long visitId) {
        return Map.of(
                "status",
                visitService.getStatusByVisitId(visitId)
        );
    }
}
