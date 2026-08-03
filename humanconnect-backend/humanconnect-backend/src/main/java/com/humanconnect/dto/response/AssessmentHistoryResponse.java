package com.humanconnect.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class AssessmentHistoryResponse {

    private int totalScore;

    private String result;

    private LocalDateTime createdAt;

}