package com.humanconnect.service;

import com.humanconnect.dto.request.AssessmentRequest;
import com.humanconnect.dto.response.AssessmentResponse;

public interface AssessmentService {

    AssessmentResponse submitAssessment(
            AssessmentRequest request,
            String email
    );

}