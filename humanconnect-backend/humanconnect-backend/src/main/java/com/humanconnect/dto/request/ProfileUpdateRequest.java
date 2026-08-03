package com.humanconnect.dto.request;

import lombok.Data;

@Data
public class ProfileUpdateRequest {

    private String fullName;
    private int age;
    private String gender;
    private String occupation;

}