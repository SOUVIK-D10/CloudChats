package com.sopvlight.cloudchat_backend.Threads.Entity;

import java.time.LocalDateTime;

import com.sopvlight.cloudchat_backend.Exception.GeneralException;

import jakarta.persistence.*;

@Entity
@Table(name = "cloudchat_message_threads")
@Inheritance(strategy = InheritanceType.SINGLE_TABLE)
@DiscriminatorColumn(name = "thread_type", discriminatorType = DiscriminatorType.STRING)
public abstract class Thread {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String threadName;

    private LocalDateTime createdAt;

    public Thread() {
        this.createdAt = LocalDateTime.now();
    }

    public Thread(String threadName) {
        this.threadName = threadName;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getThreadName() {
        return threadName;
    }

    public void setThreadName(String threadName) {
        this.threadName = threadName;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    public abstract boolean validateListeningPermissions(int userId);
    public abstract void validateMessagingPermissions(int senderId) throws GeneralException;
}