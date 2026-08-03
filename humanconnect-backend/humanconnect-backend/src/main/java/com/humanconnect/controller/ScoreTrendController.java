package com.humanconnect.controller;

import com.humanconnect.dto.response.ScoreTrendResponse;
import com.humanconnect.service.ScoreTrendService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class ScoreTrendController {

    private final ScoreTrendService scoreTrendService;

    public ScoreTrendController(ScoreTrendService scoreTrendService) {
        this.scoreTrendService = scoreTrendService;
    }

    @GetMapping("/trend")
    public List<ScoreTrendResponse> getTrend(Authentication authentication) {

        return scoreTrendService.getScoreTrend(authentication.getName());

    }
}