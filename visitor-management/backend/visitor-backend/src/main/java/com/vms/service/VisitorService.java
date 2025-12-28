package com.vms.service;

import com.vms.model.Visitor;
import com.vms.repository.VisitorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class VisitorService {

    private final VisitorRepository visitorRepository;

    /* ----------------------------------
       FIND OR CREATE VISITOR
       (Used during Visit Registration)
    ---------------------------------- */
    public Visitor findOrCreateVisitor(String name, String email, String phone) {

        Optional<Visitor> existingVisitor =
                visitorRepository.findByEmail(email);

        if (existingVisitor.isPresent()) {
            return existingVisitor.get();
        }

        Visitor visitor = new Visitor();
        visitor.setName(name);
        visitor.setEmail(email);
        visitor.setPhone(phone);

        return visitorRepository.save(visitor);
    }

    /* ----------------------------------
       FIND VISITOR BY EMAIL
    ---------------------------------- */
    public Visitor getVisitorByEmail(String email) {
        return visitorRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("Visitor not found with email: " + email));
    }

    /* ----------------------------------
       CHECK VISITOR EXISTS
    ---------------------------------- */
    public boolean existsByEmail(String email) {
        return visitorRepository.existsByEmail(email);
    }

    /* ----------------------------------
       UPDATE VISITOR DETAILS
    ---------------------------------- */
    public Visitor updateVisitor(Long visitorId, String name, String phone) {

        Visitor visitor = visitorRepository.findById(visitorId)
                .orElseThrow(() -> new RuntimeException("Visitor not found"));

        visitor.setName(name);
        visitor.setPhone(phone);

        return visitorRepository.save(visitor);
    }
}
