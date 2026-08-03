package com.humanconnect.dto.request;

import lombok.Data;

@Data
public class AssessmentRequest {

    private int stressScore;

    private int anxietyScore;

    private int happinessScore;

}