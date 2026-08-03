package com.humanconnect.service.impl;

import com.humanconnect.dto.request.LoginRequest;
import com.humanconnect.dto.request.RegisterRequest;
import com.humanconnect.dto.response.AuthResponse;
import com.humanconnect.entity.User;
import com.humanconnect.repository.UserRepository;
import com.humanconnect.security.JwtService;
import com.humanconnect.service.AuthService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
// import com.humanconnect.security.JwtService;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthServiceImpl(UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Override
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            return AuthResponse.builder()
                    .message("Email already exists")
                    .build();
        }

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .age(request.getAge())
                .gender(request.getGender())
                .occupation(request.getOccupation())
                .build();

        userRepository.save(user);

        return AuthResponse.builder()
                .message("Registration Successful")
                .build();
    }

   @Override
public AuthResponse login(LoginRequest request) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("User not found"));

    if (!passwordEncoder.matches(
            request.getPassword(),
            user.getPassword()
    )) {
        return AuthResponse.builder()
                .message("Invalid password")
                .build();
    }

    String token = jwtService.generateToken(user.getEmail());

    return AuthResponse.builder()
            .token(token)
            .message("Login Successful")
            .build();
}
}