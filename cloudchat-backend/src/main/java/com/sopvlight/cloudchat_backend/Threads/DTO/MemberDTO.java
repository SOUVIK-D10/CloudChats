package com.sopvlight.cloudchat_backend.Threads.DTO;

import com.sopvlight.cloudchat_backend.Threads.Enums.MemberRoles;
import java.time.LocalDateTime;

public record MemberDTO(
    Long id,
    Integer userId,
    MemberRoles role,
    boolean isMuted,
    boolean canPinMessages,
    LocalDateTime joinedAt
) {}