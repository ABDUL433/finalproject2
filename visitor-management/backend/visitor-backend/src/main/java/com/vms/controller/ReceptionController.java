package com.vms.controller;

import com.vms.model.Visit;
import com.vms.service.ReceptionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reception")
@RequiredArgsConstructor
public class ReceptionController {

    private final ReceptionService receptionService;

    @GetMapping("/pending")
    public List<Visit> getPendingVisits() {
        return receptionService.getPendingVisits();
    }

    @PostMapping("/approve/{visitId}")
    public void approve(@PathVariable Long visitId) {
        receptionService.approveVisit(visitId);
    }

    @PostMapping("/reject/{visitId}")
    public void reject(@PathVariable Long visitId) {
        receptionService.rejectVisit(visitId);
    }
}
