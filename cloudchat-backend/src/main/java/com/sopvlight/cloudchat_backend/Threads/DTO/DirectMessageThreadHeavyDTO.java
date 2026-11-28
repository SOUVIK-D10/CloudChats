package com.sopvlight.cloudchat_backend.Threads.DTO;

import java.util.List;

import com.sopvlight.cloudchat_backend.Common.DTO;
import com.sopvlight.cloudchat_backend.Message.DTO.MessageDTO;

public record DirectMessageThreadHeavyDTO(
    Long id,
    String name,
    List<MessageDTO> messages
)implements DTO  {}
