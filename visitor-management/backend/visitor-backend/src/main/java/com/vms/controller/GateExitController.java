package com.vms.controller;

import com.vms.service.GateExitService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/gate")
@RequiredArgsConstructor
public class GateExitController {

    private final GateExitService gateExitService;

    @PostMapping("/exit")
    public ResponseEntity<?> verifyExit(@RequestParam String email) {
        try {
            return ResponseEntity.ok(gateExitService.verifyExit(email));
        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }
}
