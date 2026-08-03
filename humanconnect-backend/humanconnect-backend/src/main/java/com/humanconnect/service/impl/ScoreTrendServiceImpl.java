package com.humanconnect.service.impl;

import com.humanconnect.dto.response.ScoreTrendResponse;
import com.humanconnect.entity.Assessment;
import com.humanconnect.entity.User;
import com.humanconnect.repository.AssessmentRepository;
import com.humanconnect.repository.UserRepository;
import com.humanconnect.service.ScoreTrendService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ScoreTrendServiceImpl implements ScoreTrendService {

    private final UserRepository userRepository;
    private final AssessmentRepository assessmentRepository;

    public ScoreTrendServiceImpl(UserRepository userRepository,
                                 AssessmentRepository assessmentRepository) {
        this.userRepository = userRepository;
        this.assessmentRepository = assessmentRepository;
    }

    @Override
    public List<ScoreTrendResponse> getScoreTrend(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Assessment> assessments =
                assessmentRepository.findByUserOrderByCreatedAtAsc(user);

        return assessments.stream()
                .map(a -> ScoreTrendResponse.builder()
                        .totalScore(a.getTotalScore())
                        .createdAt(a.getCreatedAt())
                        .build())
                .collect(Collectors.toList());
    }
}