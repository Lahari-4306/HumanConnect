package com.humanconnect.service.impl;

import com.humanconnect.dto.response.DashboardResponse;
import com.humanconnect.entity.Assessment;
import com.humanconnect.entity.User;
import com.humanconnect.repository.AssessmentRepository;
import com.humanconnect.repository.UserRepository;
import com.humanconnect.service.DashboardService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final UserRepository userRepository;
    private final AssessmentRepository assessmentRepository;


    public DashboardServiceImpl(
            UserRepository userRepository,
            AssessmentRepository assessmentRepository
    ) {
        this.userRepository = userRepository;
        this.assessmentRepository = assessmentRepository;
    }


    @Override
    public DashboardResponse getDashboard(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));


        List<Assessment> assessments =
                assessmentRepository.findByUser(user);


        Assessment latestAssessment =
                assessmentRepository.findTopByUserOrderByCreatedAtDesc(user);


        return DashboardResponse.builder()
                .name(user.getFullName())
                .email(user.getEmail())
                .latestScore(
                        latestAssessment != null
                                ? latestAssessment.getTotalScore()
                                : 0
                )
                .status(
                        latestAssessment != null
                                ? latestAssessment.getResult()
                                : "No Assessment"
                )
                .totalAssessments(assessments.size())
                .build();
    }
}