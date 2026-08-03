package com.humanconnect.service.impl;

import com.humanconnect.entity.Assessment;
import com.humanconnect.entity.User;
import com.humanconnect.repository.AssessmentRepository;
import com.humanconnect.repository.UserRepository;
import com.humanconnect.service.AssessmentHistoryService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AssessmentHistoryServiceImpl implements AssessmentHistoryService {

    private final AssessmentRepository assessmentRepository;
    private final UserRepository userRepository;

    public AssessmentHistoryServiceImpl(
            AssessmentRepository assessmentRepository,
            UserRepository userRepository
    ) {
        this.assessmentRepository = assessmentRepository;
        this.userRepository = userRepository;
    }

    @Override
    public List<Assessment> getHistory(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return assessmentRepository.findByUserOrderByCreatedAtDesc(user);
    }
}