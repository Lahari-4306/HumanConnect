package com.humanconnect.service;

import com.humanconnect.dto.request.ProfileUpdateRequest;
import com.humanconnect.dto.response.ProfileResponse;

public interface ProfileService {

    ProfileResponse getProfile(String email);

    ProfileResponse updateProfile(
            String email,
            ProfileUpdateRequest request
    );

}