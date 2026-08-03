package com.humanconnect.dto.response;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class ScoreTrendResponse {

    private int totalScore;
    private LocalDateTime createdAt;

}