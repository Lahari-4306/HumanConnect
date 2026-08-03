package com.humanconnect.repository;

import com.humanconnect.entity.Assessment;
import com.humanconnect.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AssessmentRepository extends JpaRepository<Assessment, Long> {

    // Used by Dashboard
    List<Assessment> findByUser(User user);

    Assessment findTopByUserOrderByCreatedAtDesc(User user);

    // Used by History
    List<Assessment> findByUserOrderByCreatedAtDesc(User user);

    List<Assessment> findByUserOrderByCreatedAtAsc(User user);

}