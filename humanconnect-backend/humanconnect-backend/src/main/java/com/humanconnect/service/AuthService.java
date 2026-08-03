package com.humanconnect.service;

import com.humanconnect.dto.request.LoginRequest;
import com.humanconnect.dto.request.RegisterRequest;
import com.humanconnect.dto.response.AuthResponse;

public interface AuthService {

    AuthResponse register(RegisterRequest request);

    AuthResponse login(LoginRequest request);
}