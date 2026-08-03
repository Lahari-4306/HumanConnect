package com.humanconnect.service.impl;

import com.humanconnect.dto.request.AssessmentRequest;
import com.humanconnect.dto.response.AssessmentResponse;
import com.humanconnect.entity.Assessment;
import com.humanconnect.entity.User;
import com.humanconnect.repository.AssessmentRepository;
import com.humanconnect.repository.UserRepository;
import com.humanconnect.service.AssessmentService;
import org.springframework.stereotype.Service;
// import com.humanconnect.dto.response.AssessmentResponse;
import java.time.LocalDateTime;

@Service
public class AssessmentServiceImpl implements AssessmentService {

    private final AssessmentRepository assessmentRepository;
    private final UserRepository userRepository;


    public AssessmentServiceImpl(
            AssessmentRepository assessmentRepository,
            UserRepository userRepository
    ) {
        this.assessmentRepository = assessmentRepository;
        this.userRepository = userRepository;
    }


@Override
public AssessmentResponse submitAssessment(
        AssessmentRequest request,
        String email
) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() ->
                    new RuntimeException("User not found")
            );


    int totalScore =
            request.getStressScore()
            + request.getAnxietyScore()
            + request.getHappinessScore();


    String result;
    String recommendation;


   if(totalScore <= 10) {

    result = "Healthy";

    recommendation =
            "🌟 Great job taking care of your mental health!\n\n"
            + "🧘 Keep building positive habits:\n\n"
            + "😊 Spend quality time with friends and family.\n\n"
            + "🎨 Continue hobbies and activities that make you happy.\n\n"
            + "🌱 Explore new experiences and keep growing.\n\n"
            + "🫠 Your positive mindset is something worth maintaining!";
}

    else if(totalScore <= 20) {

    result = "Moderate";

    recommendation =
            "💙 Take a moment for yourself today.\n\n"
            + "Here are some activities that may help you feel better:\n\n"
            + "📞 Connect with someone you care about - "
            + "call a friend or family member and share your thoughts.\n\n"
            + "🚶 Take a short walk - spending time outside can help refresh your mind.\n\n"
            + "🎵 Listen to calming music or do something you enjoy.\n\n"
            + "🧘 Practice deep breathing or relaxation exercises for a few minutes.\n\n"
            + "Remember, small steps every day can improve your mental well-being.";
}

    else {

    result = "Needs Attention";

    recommendation =
            "❤️ You are not alone. Taking care of your mental health is important.\n\n"
            + "Consider these steps:\n\n"
            + "📞 Reach out to a trusted friend or family member today.\n\n"
            + "🤝 Spend time with people who make you feel supported.\n\n"
            + "🌿 Try calming activities like walking, breathing exercises, or meditation.\n\n"
            + "💬 Sharing your feelings with someone you trust can make things easier.\n\n"
            + "If these feelings continue, consider seeking professional support.";
}


    Assessment assessment = Assessment.builder()

            .stressScore(request.getStressScore())

            .anxietyScore(request.getAnxietyScore())

            .happinessScore(request.getHappinessScore())

            .totalScore(totalScore)

            .result(result)

            .recommendation(recommendation)

            .createdAt(LocalDateTime.now())

            .user(user)

            .build();


    assessmentRepository.save(assessment);


    return AssessmentResponse.builder()

            .totalScore(totalScore)

            .result(result)

            .recommendation(recommendation)

            .build();

}
}