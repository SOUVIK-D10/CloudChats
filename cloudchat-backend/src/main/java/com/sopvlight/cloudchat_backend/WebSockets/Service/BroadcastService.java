package com.sopvlight.cloudchat_backend.WebSockets.Service;

import java.util.HashMap;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

import com.sopvlight.cloudchat_backend.Message.DTO.MessageDTO;
import com.sopvlight.cloudchat_backend.Threads.DTO.DirectMessageThreadLightDTO;

@Service
public class BroadcastService {
    private final Logger log= LoggerFactory.getLogger(BroadcastService.class);
    @Autowired
    private SimpMessagingTemplate messagingTemplate;
    public void sendMessage(Long threadId, MessageDTO dto) {
        String destination = "/topic/thread/" + threadId;
        messagingTemplate.convertAndSend(destination, dto);
    }
    public void newThreadNotification(String username, DirectMessageThreadLightDTO dto){
        String destination="/topic/"+username+"/new/thread";
        log.info(destination+" sending thread notification from "+dto.name());
        messagingTemplate.convertAndSend(destination,dto);
        log.info(destination+" sent thread notification from "+dto.name());
    }
    public void msgReadSignal(Long threadId, List<Long> ids){
        String destination = "/topic/thread/" + threadId +"/updates";
        messagingTemplate.convertAndSend(destination, ids);
    }
    // public <T> void msgStatusUpdateBroadcast(String field, T currentStatus, Long threadId){
    //     HashMap<String,Object> payload = new HashMap<>();
    //     payload.put("field", field);
    //     payload.put("status", currentStatus);
    //     String destination = "/topic/thread/" + threadId +"/updates";
    //     messagingTemplate.convertAndSend(destination, (Object) payload);
    // }
}
