package com.sopvlight.cloudchat_backend.WebSockets.Service;

import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import com.sopvlight.cloudchat_backend.Message.DTO.MessageDTO;
import com.sopvlight.cloudchat_backend.Threads.DTO.DirectMessageThreadLightDTO;

@Service
public class BroadcastService {
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    public void sendMessage(Long threadId, MessageDTO dto) {
        String destination = "/topic/thread/" + threadId;
        messagingTemplate.convertAndSend(destination, dto);
    }
    public void newThreadNotification(String username, DirectMessageThreadLightDTO dto){
        String destination="/topic/"+username+"/new-thread";
        messagingTemplate.convertAndSend(destination,dto);
    }
}
