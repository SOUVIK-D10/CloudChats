package com.sopvlight.cloudchat_backend.Message.DTO;

import org.hibernate.validator.constraints.Length;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;


public record SendMessageDTO(
    @NotNull(message = "Thread Id cannot be null")
    @Positive(message = "Thread Id Inconsistent")
    Long threadId,
    @NotNull(message = "The content cannot be null")
    @NotEmpty(message = "The content can be empty")
    @Length(max = 10000, message = "10000 characters is the limit")
    String content
) {
    
}
