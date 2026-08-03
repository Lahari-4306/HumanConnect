package com.humanconnect.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AssessmentResponse {

    private int stressScore;
    private int anxietyScore;
    private int happinessScore;
    private int totalScore;
    private String result;
    private String message;
    private String recommendation;

}