package com.sopvlight.cloudchat_backend.Message.Service;

import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sopvlight.cloudchat_backend.Exception.GeneralException;
import com.sopvlight.cloudchat_backend.Message.DTO.MessageDTO;
import com.sopvlight.cloudchat_backend.Message.Entity.Message;
import com.sopvlight.cloudchat_backend.Message.Repo.MessageRepo;
import com.sopvlight.cloudchat_backend.Threads.Service.ThreadLookUpService;
import com.sopvlight.cloudchat_backend.Users.Service.UserService;
import com.sopvlight.cloudchat_backend.WebSockets.Service.BroadcastService;

import jakarta.transaction.Transactional;

@Service
public class MessageService {
    @SuppressWarnings("unused")
    private final Logger log = LoggerFactory.getLogger(MessageService.class);
    private final MessageRepo messageRepo;
    private final UserService userService;
    private final BroadcastService broadcastService;
    private final ThreadLookUpService threadService;
    @Autowired
    public MessageService(MessageRepo messageRepo, UserService userService,BroadcastService broadcastService, ThreadLookUpService threadService) {
        this.messageRepo = messageRepo;
        this.userService=userService;
        this.broadcastService=broadcastService;
        this.threadService=threadService;
    }
    @Transactional
    private MessageDTO saveMessage(Long threadId, String content, int senderId) throws GeneralException{
        Message message = new Message(threadId, content, senderId);
        message = messageRepo.save(message);
        return mapMessageToMessageDTO(message);
    }
    private MessageDTO mapMessageToMessageDTO(Message m) throws GeneralException{
        return new MessageDTO(m.getId(), 
                                        m.getThreadId(),
                                        m.getContent(),
                                        userService.getUsernameByUserId(m.getSenderId()),
                                        m.getTimestamp(),
                                        m.isEdited(),
                                        m.isPinned(),
                                        m.isRead(),
                                        m.isStarred());
    }
    public void sendMessage(Long threadId, String content, int senderId) throws GeneralException{
        threadService.getThreadById(threadId).validateMessagingPermissions(senderId);
        MessageDTO dto = saveMessage(threadId, content, senderId);
        broadcastService.sendMessage(threadId, dto );
    }
    public List<MessageDTO> getMessageHistory(Long threadId) throws GeneralException{
        List<Message> list = messageRepo.findAllByThreadId(threadId);
        List<MessageDTO> listDTO = new ArrayList<>();
        for( Message m:list){
            listDTO.add(mapMessageToMessageDTO(m));
        }
        return listDTO;
    }
    @Transactional
    public void editMessage(int userId, Long id, Long threadId, String content) throws GeneralException {
        Message msg = messageRepo.findByIdAndThreadIdAndSenderIdAndIsDeletedFalse(id,threadId,userId)
                                    .orElseThrow(()->new GeneralException("400:Either requested message is invalid or you don't have sufficient permissions"));
        msg.edited();
        msg.unread();
        msg.setContent(content);
        messageRepo.save(msg);
        MessageDTO dto = mapMessageToMessageDTO(msg);
        broadcastService.sendMessage(threadId, dto);
    }
    public void deleteMessage(int userId, Long threadId, Long id) throws GeneralException {
        int ok = messageRepo.softDeleteById(id, threadId, userId); 
        if(ok < 1) throw new GeneralException("400:Either requested message is invalid or you don't have sufficient permissions");
    }
    public void pinToggle(int userId, Long threadId, Long id) throws GeneralException {
        int ok = messageRepo.togglePin(id, threadId, userId); 
        if(ok < 1) throw new GeneralException("400:Either requested message is invalid or you don't have sufficient permissions");
    }
    public void starToggle(int userId, Long threadId, Long id) throws GeneralException {
        int ok = messageRepo.toggleStar(id, threadId, userId); 
        if(ok < 1) throw new GeneralException("400:Either requested message is invalid or you don't have sufficient permissions");
    }
    @Transactional 
    public void readMessage(int userId, Long threadId, List<Long> ids) throws GeneralException {
        if (ids == null || ids.isEmpty()) return;
        threadService.getThreadById(threadId).validateListeningPermissions(userId);
        int ok = messageRepo.markMessagesRead(threadId, ids,userId);
        if(ok < 1) throw new GeneralException("400:Either requested message is invalid or you don't have sufficient permissions");
    }
}
