package com.sopvlight.cloudchat_backend.Threads.DTO;

import java.time.LocalDateTime;
import java.util.List;

import com.sopvlight.cloudchat_backend.Message.DTO.MessageDTO;

public record GroupChatThreadHeavyDTO(
    Long id,
    String threadName,
    String groupIconUrl,
    String description,
    Long creatorId,
    boolean onlyAdminsCanPost,
    boolean allowMemberInvites,
    LocalDateTime createdAt,
    List<MemberDTO> members,
    List<MessageDTO> messages
) {}