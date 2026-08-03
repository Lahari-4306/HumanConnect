package com.humanconnect.service;

import com.humanconnect.dto.response.ScoreTrendResponse;

import java.util.List;

public interface ScoreTrendService {

    List<ScoreTrendResponse> getScoreTrend(String email);

}