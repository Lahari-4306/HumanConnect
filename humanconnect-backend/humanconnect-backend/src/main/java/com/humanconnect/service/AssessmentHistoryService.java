package com.humanconnect.service;

import com.humanconnect.entity.Assessment;

import java.util.List;

public interface AssessmentHistoryService {

    List<Assessment> getHistory(String email);

}