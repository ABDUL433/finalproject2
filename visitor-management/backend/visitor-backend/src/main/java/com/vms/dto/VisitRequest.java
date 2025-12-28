package com.vms.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class VisitRequest {
    private String name;
    private String email;
    private String phone;
    private String purpose;
}
