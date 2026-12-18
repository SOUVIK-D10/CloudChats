package com.sopvlight.cloudchat_backend.Message.DTO;

import java.util.List;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record ReadMessgagesRequestDTO(
    @NotNull(message = "Thread Id cannot be null")
    @Positive(message = "Thread Id Inconsistent")
    Long threadId,

    @NotNull(message = "Ids cannot be null")
    @NotEmpty(message = "Ids cannot be empty")
    List<@NotNull @Positive Long> ids
) {}