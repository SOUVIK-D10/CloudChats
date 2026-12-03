package com.sopvlight.cloudchat_backend.Threads.Repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.sopvlight.cloudchat_backend.Threads.Entity.Thread;

@Repository
public interface ThreadRepo extends JpaRepository<Thread, Long> {

}