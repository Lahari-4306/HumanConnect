package com.humanconnect.controller;

import com.humanconnect.dto.request.ProfileUpdateRequest;
import com.humanconnect.dto.response.ProfileResponse;
import com.humanconnect.service.ProfileService;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @GetMapping
    public ProfileResponse getProfile(Authentication authentication) {

        String email = authentication.getName();

        return profileService.getProfile(email);
    }

    @PutMapping
    public ProfileResponse updateProfile(
            Authentication authentication,
            @RequestBody ProfileUpdateRequest request
    ) {

        String email = authentication.getName();

        return profileService.updateProfile(email, request);
    }
}