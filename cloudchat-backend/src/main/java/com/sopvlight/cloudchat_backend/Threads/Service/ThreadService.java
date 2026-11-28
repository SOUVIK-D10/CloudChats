package com.sopvlight.cloudchat_backend.Threads.Service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.sopvlight.cloudchat_backend.Common.DTO;
import com.sopvlight.cloudchat_backend.Exception.GeneralException;
import com.sopvlight.cloudchat_backend.Threads.Entity.Thread;
import com.sopvlight.cloudchat_backend.Threads.Repo.ThreadRepo;


@Service
public class ThreadService {
    // private GroupMessageThreadService gmService;
    private DirectMessageThreadService dmService;
    private ThreadRepo repo;
    public static boolean validateListeningPermissions(int userId, Thread thread){
        return true;
    }
    public static boolean validateListeningPermissions(int userId, Long threadId){
        return true;
    }
}
