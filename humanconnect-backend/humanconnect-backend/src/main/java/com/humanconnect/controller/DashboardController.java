package com.humanconnect.controller;

import com.humanconnect.dto.response.DashboardResponse;
import com.humanconnect.service.DashboardService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {


    private final DashboardService dashboardService;


    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }


    @GetMapping
    public DashboardResponse getDashboard(
            Authentication authentication
    ) {

        String email = authentication.getName();


        return dashboardService.getDashboard(email);
    }
}