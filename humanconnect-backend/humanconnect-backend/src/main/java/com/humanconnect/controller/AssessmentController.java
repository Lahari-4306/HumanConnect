package com.humanconnect.controller;

import com.humanconnect.dto.request.AssessmentRequest;
import com.humanconnect.dto.response.AssessmentResponse;
import com.humanconnect.service.AssessmentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/assessment")
@CrossOrigin(origins = "*")
public class AssessmentController {

    private final AssessmentService assessmentService;


    public AssessmentController(AssessmentService assessmentService) {
        this.assessmentService = assessmentService;
    }


    @PostMapping("/submit")
public ResponseEntity<AssessmentResponse> submitAssessment(
            @RequestBody AssessmentRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();


       AssessmentResponse response =
        assessmentService.submitAssessment(
                request,
                email
        );


        return ResponseEntity.ok(response);
    }
}