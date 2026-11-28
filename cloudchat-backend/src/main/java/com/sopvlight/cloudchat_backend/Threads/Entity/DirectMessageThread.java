package com.sopvlight.cloudchat_backend.Threads.Entity;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("DIRECT")
public class DirectMessageThread extends Thread {

    private Integer userOneId;
    private Integer userTwoId;
    private Boolean userOneBlocked;
    private Boolean userTwoBlocked;

    public DirectMessageThread(String threadName, Integer userOneId, Integer userTwoId) {
        super(threadName);
        this.userOneId = userOneId;
        this.userTwoId = userTwoId;
        this.userOneBlocked=false;
        this.userTwoBlocked=false;
    }

    public Boolean getUserOneBlocked() {
        return userOneBlocked;
    }

    public void setUserOneBlocked(Boolean userOneBlocked) {
        this.userOneBlocked = userOneBlocked;
    }

    public Boolean getUserTwoBlocked() {
        return userTwoBlocked;
    }

    public void setUserTwoBlocked(Boolean userTwoBlocked) {
        this.userTwoBlocked = userTwoBlocked;
    }

    public DirectMessageThread() {
        super();
    }

    public Integer getUserOneId() {
        return userOneId;
    }

    public void setUserOneId(Integer userOneId) {
        this.userOneId = userOneId;
    }

    public Integer getUserTwoId() {
        return userTwoId;
    }

    public void setUserTwoId(Integer userTwoId) {
        this.userTwoId = userTwoId;
    }

}