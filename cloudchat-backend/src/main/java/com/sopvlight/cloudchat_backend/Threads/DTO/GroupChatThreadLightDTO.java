package com.sopvlight.cloudchat_backend.Threads.DTO;

import java.time.LocalDateTime;

public record GroupChatThreadLightDTO(
    Long id,
    String threadName,
    String groupIconUrl,
    LocalDateTime createdAt
) {}