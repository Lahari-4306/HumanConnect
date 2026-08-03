package com.humanconnect.controller;

import com.humanconnect.entity.Assessment;
import com.humanconnect.service.AssessmentHistoryService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assessment")
@CrossOrigin(origins = "*")
public class AssessmentHistoryController {

    private final AssessmentHistoryService assessmentHistoryService;

    public AssessmentHistoryController(AssessmentHistoryService assessmentHistoryService) {
        this.assessmentHistoryService = assessmentHistoryService;
    }

    @GetMapping("/history")
    public List<Assessment> getHistory(Authentication authentication) {

        return assessmentHistoryService.getHistory(
                authentication.getName()
        );
    }
}