package com.sopvlight.cloudchat_backend.Threads.Repo;

import com.sopvlight.cloudchat_backend.Threads.Entity.ChannelThread;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ChannelMessageThreadRepo extends JpaRepository<ChannelThread, Long> {
    
    // Example query to find all public broadcast channels
    List<ChannelThread> findByIsPublicTrue();
}