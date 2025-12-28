package com.vms.util;

import com.vms.config.JwtConfig;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class JwtUtil {

    private final JwtConfig jwtConfig;

    public String getSecret() {
        return jwtConfig.getSecret();
    }
}
