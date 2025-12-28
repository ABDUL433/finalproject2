package com.vms.repository;

import com.vms.model.Visit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface VisitRepository extends JpaRepository<Visit, Long> {

    /* ----------------------------------
       RECEPTION DASHBOARD
    ---------------------------------- */
    @Query("""
        SELECT v FROM Visit v
        JOIN FETCH v.visitor
        WHERE v.status = :status
        ORDER BY v.createdAt DESC
    """)
    List<Visit> findByStatusWithVisitor(@Param("status") String status);

    /* ----------------------------------
       GET LATEST VISIT BY EMAIL
    ---------------------------------- */
    Optional<Visit> findTopByVisitorEmailOrderByCreatedAtDesc(String email);

    /* ----------------------------------
       GATE LOGS
    ---------------------------------- */
    List<Visit> findByStatusInOrderByGateInTimeDesc(List<String> statuses);

    /* ----------------------------------
       ✅ REQUIRED: PREVENT MULTIPLE ACTIVE VISITS
    ---------------------------------- */
    boolean existsByVisitorEmailAndStatusIn(
            String email,
            List<String> statuses
    );
}
