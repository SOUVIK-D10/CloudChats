package com.sopvlight.cloudchat_backend.Security.Auth.Filter;

import com.sopvlight.cloudchat_backend.Exception.GeneralException;
import com.sopvlight.cloudchat_backend.Security.Auth.Model.UserData;
import com.sopvlight.cloudchat_backend.Threads.Service.ThreadLookUpService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

@Component
public class SubscriptionSecurityInterceptor implements ChannelInterceptor {

    @Autowired
    private ThreadLookUpService threadService;

    @Override
    public Message<?> preSend(Message<?> message, MessageChannel channel) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(message);
        StompCommand command = accessor.getCommand();
        if (command == null) {
            return message;
        }

        if (StompCommand.SEND.equals(command)) {
            String dest = accessor.getDestination();
            if (dest == null || !dest.startsWith("/app/")) {
                throw new AccessDeniedException("Direct publish to broker destination is forbidden");
            }
            return message;
        }

        if (StompCommand.SUBSCRIBE.equals(command)) {
            String destination = accessor.getDestination();

            if (destination == null || destination.contains("*") || destination.contains(">")) {
                throw new AccessDeniedException("Invalid subscription destination");
            }

            Authentication auth = (Authentication) accessor.getUser();
            if (auth == null || !auth.isAuthenticated()) {
                throw new AccessDeniedException("Unauthenticated subscription request");
            }
            UserData currentUser = (UserData) auth.getPrincipal();

            if (destination.startsWith("/topic/thread/")) {
                String parts[] = destination.split("/");
                if (parts.length != 4) {
                    throw new AccessDeniedException("Invalid subscription destination");
                }
                Long threadId;
                try {
                    threadId = Long.parseLong(parts[3]);
                } catch (NumberFormatException e) {
                    throw new AccessDeniedException("Invalid thread ID in subscription destination");
                }

                boolean isParticipant;
                try {
                    isParticipant = threadService
                            .getThreadById(threadId)
                            .validateListeningPermissions(currentUser.getUserId());
                } catch (GeneralException e) {
                    throw new AccessDeniedException("Thread not found or user not authorized");
                }

                if (!isParticipant) {
                    throw new AccessDeniedException("Unauthorized subscription to thread " + threadId);
                }
            } else if (destination.startsWith("/topic/") && destination.endsWith("/new-thread")) {
                if (destination.length() <= 18) {
                    throw new AccessDeniedException("Invalid notification topic");
                }
                String username = destination.substring(7, destination.length() - 11);
                if ( username == null || username.length() < 3 || username.length() > 10 || !username.equals(currentUser.getUniqueName())) {
                    throw new AccessDeniedException("Not Authorized to access");
                }
            } else {
                throw new AccessDeniedException("Invalid subscription destination");
            }
        }
        return message;
    }
}