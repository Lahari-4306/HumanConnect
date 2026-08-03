package com.humanconnect.service;

import com.humanconnect.dto.response.DashboardResponse;

public interface DashboardService {

    DashboardResponse getDashboard(String email);

}