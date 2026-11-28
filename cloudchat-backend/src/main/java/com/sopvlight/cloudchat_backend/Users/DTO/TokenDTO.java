package com.sopvlight.cloudchat_backend.Users.DTO;

public record TokenDTO(
    String accessToken,
    String refreshToken,
    String username
) {
    
}
