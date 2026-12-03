package com.sopvlight.cloudchat_backend.Users.DTO;

import com.fasterxml.jackson.annotation.JsonIgnore;

public record TokenDTO(
    String accessToken,
    @JsonIgnore 
    String refreshToken,
    String username
) {
    
}
