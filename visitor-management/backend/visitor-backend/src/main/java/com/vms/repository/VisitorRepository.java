package com.vms.repository;

import com.vms.model.Visitor;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface VisitorRepository extends JpaRepository<Visitor, Long> {

    Optional<Visitor> findByEmail(String email);

    boolean existsByEmail(String email); // ✅ REQUIRED
}
