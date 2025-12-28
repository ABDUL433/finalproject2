package com.vms.controller;

import com.vms.service.GateService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/gate")
@RequiredArgsConstructor
public class GateController {

    private final GateService gateService;

    @PostMapping("/in")
    public ResponseEntity<String> gateIn(@RequestBody Map<String, Long> body) {
        return ResponseEntity.ok(
                gateService.gateIn(body.get("visitId"))
        );
    }

    @PostMapping("/out")
    public ResponseEntity<String> gateOut(@RequestBody Map<String, Long> body) {
        return ResponseEntity.ok(
                gateService.gateOut(body.get("visitId"))
        );
    }
}


