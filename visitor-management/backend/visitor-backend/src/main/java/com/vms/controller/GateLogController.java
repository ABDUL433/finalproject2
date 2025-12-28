package com.vms.controller;

import com.vms.model.Visit;
import com.vms.service.GateLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/gate/logs")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class GateLogController {

    private final GateLogService gateLogService;

    /* ----------------------------------
       GET ALL GATE LOGS
       (Visitors who entered the gate)
    ---------------------------------- */
    @GetMapping
    public List<Visit> getGateLogs() {
        return gateLogService.getGateLogs();
    }
}
