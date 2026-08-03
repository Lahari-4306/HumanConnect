package com.humanconnect.service.impl;

import com.humanconnect.dto.request.ProfileUpdateRequest;
import com.humanconnect.dto.response.ProfileResponse;
import com.humanconnect.entity.User;
import com.humanconnect.repository.UserRepository;
import com.humanconnect.service.ProfileService;
import org.springframework.stereotype.Service;

@Service
public class ProfileServiceImpl implements ProfileService {

    private final UserRepository userRepository;

    public ProfileServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public ProfileResponse getProfile(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ProfileResponse.builder()
                .fullName(user.getFullName())
                .email(user.getEmail())
                .age(user.getAge())
                .gender(user.getGender())
                .occupation(user.getOccupation())
                .build();
    }

    @Override
    public ProfileResponse updateProfile(
            String email,
            ProfileUpdateRequest request
    ) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        user.setFullName(request.getFullName());
        user.setAge(request.getAge());
        user.setGender(request.getGender());
        user.setOccupation(request.getOccupation());

        userRepository.save(user);

        return ProfileResponse.builder()
                .fullName(user.getFullName())
                .email(user.getEmail())
                .age(user.getAge())
                .gender(user.getGender())
                .occupation(user.getOccupation())
                .build();
    }
}