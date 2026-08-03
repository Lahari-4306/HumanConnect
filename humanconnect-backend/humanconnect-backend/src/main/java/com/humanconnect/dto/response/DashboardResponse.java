package com.humanconnect.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class DashboardResponse {

    private String name;

    private String email;

    private int latestScore;

    private String status;

    private int totalAssessments;
}