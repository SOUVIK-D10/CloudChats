package com.sopvlight.cloudchat_backend.Threads.Service;

import org.springframework.stereotype.Service;

import com.sopvlight.cloudchat_backend.Exception.GeneralException;
import com.sopvlight.cloudchat_backend.Threads.Entity.Thread;
import com.sopvlight.cloudchat_backend.Threads.Repo.ThreadRepo;


@Service
public class ThreadLookUpService {
    // private GroupMessageThreadService gmService;
    private ThreadRepo repo;

    ThreadLookUpService(ThreadRepo repo){
        this.repo = repo;
    }
    
    public Thread getThreadById(Long threadId) throws GeneralException{
        return repo.findById(threadId).orElseThrow(() -> new GeneralException("400:No Such Thread Exists"));
    }
}
