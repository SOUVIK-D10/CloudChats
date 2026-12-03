package com.sopvlight.cloudchat_backend.Threads.Entity;

import com.sopvlight.cloudchat_backend.Exception.GeneralException;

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
        this.userOneBlocked = false;
        this.userTwoBlocked = false;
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

    public boolean validateListeningPermissions(int userId) {
        if (userId == this.userOneId || userId == this.userTwoId) {
            return true;
        }
        return false;
    }

    public void validateMessagingPermissions(int senderId) throws GeneralException {
        if (senderId != this.userOneId && senderId != this.userTwoId) {
            throw new GeneralException("401:Not Member of this chat");
        }
        if (this.userOneBlocked || this.userTwoBlocked) {
            if (senderId == this.userOneId && this.userOneBlocked)
                throw new GeneralException("400:Un-block first");
            else if (senderId == this.userTwoId && this.userTwoBlocked)
                throw new GeneralException("400:Un-block first");
            else
                throw new GeneralException("403:You Are Blocked");
        }
    }

}