package com.sopvlight.cloudchat_backend.Security.Auth.Filter;


import com.sopvlight.cloudchat_backend.Security.Auth.Model.UserData;
import com.sopvlight.cloudchat_backend.Threads.Repo.DirectMessageThreadRepo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

@Component
public class SubscriptionSecurityInterceptor implements ChannelInterceptor {

    @Autowired
    private DirectMessageThreadRepo threadRepository;

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(message);

        // Check if the command is a SUBSCRIBE action
        if ("SUBSCRIBE".equals(accessor.getCommand().name())) {
            String destination = accessor.getDestination(); // e.g. "/topic/thread/2"

            if (destination != null && destination.startsWith("/topic/thread/")) {
                Long threadId = Long.parseLong(destination.replace("/topic/thread/", ""));
                
                Authentication auth = (Authentication) accessor.getUser();
                if (auth == null || !auth.isAuthenticated()) {
                    throw new AccessDeniedException("Unauthenticated subscription request");
                }

                UserData currentUser = (UserData) auth.getPrincipal();

                // Query DB to verify if user is user_one or user_two in this thread
                boolean isParticipant = threadRepository.existsByIdAndUserOneIdOrUserTwoId(
                    threadId, currentUser.getUserId(), currentUser.getUserId()
                );

                if (!isParticipant) {
                    throw new AccessDeniedException("Unauthorized subscription to thread " + threadId);
                }
            }
        }
        return message;
    }
}