package com.sopvlight.cloudchat_backend.Threads.Repo;

import com.sopvlight.cloudchat_backend.Threads.Entity.GroupChatThread;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GroupChatThreadRepo extends JpaRepository<GroupChatThread, Long> {
    // Add group-specific queries here (e.g., finding groups by creator)

}