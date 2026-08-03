package com.humanconnect.dto.response;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class ProfileResponse {

    private String fullName;
    private String email;
    private int age;
    private String gender;
    private String occupation;

}