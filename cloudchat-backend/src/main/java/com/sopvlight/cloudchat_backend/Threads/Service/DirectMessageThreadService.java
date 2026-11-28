package com.sopvlight.cloudchat_backend.Threads.Service;

import java.util.List;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.sopvlight.cloudchat_backend.Threads.DTO.DirectMessageThreadHeavyDTO;
import com.sopvlight.cloudchat_backend.Threads.DTO.DirectMessageThreadLightDTO;
import com.sopvlight.cloudchat_backend.Threads.Entity.DirectMessageThread;
import com.sopvlight.cloudchat_backend.Exception.GeneralException;
import com.sopvlight.cloudchat_backend.Message.DTO.MessageDTO;

import com.sopvlight.cloudchat_backend.Message.Service.MessageService;
import com.sopvlight.cloudchat_backend.Threads.Repo.DirectMessageThreadRepo;
import com.sopvlight.cloudchat_backend.Users.Service.UserService;
import com.sopvlight.cloudchat_backend.WebSockets.Service.BroadcastService;




@Service
public class DirectMessageThreadService {
    // private ThreadRepo threadRepo;
    private DirectMessageThreadRepo dmRepo;
    private UserService userService;
    private MessageService messageService;
    private BroadcastService broadcastService;
    private final Logger log;

    @Autowired
    public DirectMessageThreadService(DirectMessageThreadRepo dmRepo,
            UserService userService, MessageService messageService, BroadcastService broadcastService) {
        this.dmRepo = dmRepo;
        this.userService = userService;
        this.messageService = messageService;
        this.log = LoggerFactory.getLogger(DirectMessageThreadService.class);
        this.broadcastService = broadcastService;
    }
    
    public Long createPrivateThread(int userId, String usernameFirst, String usernameSecond ) throws GeneralException {
        int otherUserId =  userService.getUserIdByUsername(usernameSecond);
        long id = -1;

        try{
            id = dmRepo.findIdByUserOneIdAndUserTwoId(userId, otherUserId).orElseThrow();
        }
        catch(Exception e){
            DirectMessageThread thread = new DirectMessageThread(usernameFirst+"/"+usernameSecond, userId, otherUserId);
            thread = dmRepo.save(thread);
            id=thread.getId();
            broadcastService.newThreadNotification(usernameSecond, mapToLightDTO(otherUserId, thread));
        }

        return id;
    }

    private static String getFirstUsername(String input) {
        int slashIndex = input.indexOf('/');
        if (slashIndex == -1) return input; 
        return input.substring(0, slashIndex);
    }

    private static String getSecondUsername(String input) {
        int slashIndex = input.indexOf('/');
        if (slashIndex == -1) return "";
        return input.substring(slashIndex + 1);
    }

    public DirectMessageThreadHeavyDTO getChatById(int userId,Long threadId) throws GeneralException{
        DirectMessageThread thread = dmRepo.findByUserIdAndThreadId(userId,threadId)
                                            .orElseThrow(() -> new GeneralException("400:No Such Thread Exists"));
        
        return DirectMessageThreadService.mapToHeavyDTO(userId, thread, messageService.getMessageHistory(threadId));
    }

    public List<DirectMessageThreadLightDTO> getAllChats(int userId){
        List<DirectMessageThread> list = dmRepo.findAllMy(userId);
        List<DirectMessageThreadLightDTO> dtos = list.stream()
                                                        .map(thread -> mapToLightDTO(userId, thread))
                                                        .collect(Collectors.toList());
        return dtos;
    }

    public static void validateMessagingPermissions(int senderId, DirectMessageThread thread) throws GeneralException {
        if(senderId != thread.getUserOneId() && senderId != thread.getUserTwoId()){
            throw new GeneralException("401:Not Member of this chat");
        }
        if(thread.getUserOneBlocked() || thread.getUserTwoBlocked()){
            if(senderId == thread.getUserOneId() && thread.getUserOneBlocked()) throw new GeneralException("400:Un-block first");
            else if(senderId == thread.getUserTwoId() && thread.getUserTwoBlocked()) throw new GeneralException("400:Un-block first");
            else throw new GeneralException("403:You Are Blocked");
        }
    }
    public boolean validateListeningPermissions(int userId, DirectMessageThread thread) throws GeneralException {
        if(userId != thread.getUserOneId() || userId != thread.getUserTwoId()){
            return false;
        }
        return true;
    }
    // public static boolean validateListeningPermissions(int userId, Long threadId) throws GeneralException {

    //     return true;
    // }

    
    public static DirectMessageThreadHeavyDTO mapToHeavyDTO(int userId, DirectMessageThread thread,List<MessageDTO> messageDTOs){
        String name = thread.getUserOneId()==userId ? getSecondUsername(thread.getThreadName()) : getFirstUsername(thread.getThreadName());
        DirectMessageThreadHeavyDTO dto = new DirectMessageThreadHeavyDTO(thread.getId(),
                                                                            name,
                                                                            messageDTOs
                                                                            );
        return dto;
    }
    public static DirectMessageThreadLightDTO mapToLightDTO(int userId, DirectMessageThread thread){
        String name = thread.getUserOneId()==userId ? getSecondUsername(thread.getThreadName()) : getFirstUsername(thread.getThreadName());
        DirectMessageThreadLightDTO dto = new DirectMessageThreadLightDTO(thread.getId(),name);
        return dto;
    }

}
