package com.sopvlight.cloudchat_backend.Threads.DTO;

import com.sopvlight.cloudchat_backend.Common.DTO;

public record DirectMessageThreadLightDTO(
    Long id,
    String name
) implements DTO {
}
