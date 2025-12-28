package com.vms.repository;

import com.vms.model.GateLog;
import org.springframework.data.jpa.repository.JpaRepository;

public interface GateLogRepository extends JpaRepository<GateLog, Long> {
}
