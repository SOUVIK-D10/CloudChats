package com.sopvlight.cloudchat_backend.Threads.Entity;

import com.sopvlight.cloudchat_backend.Exception.GeneralException;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("CHANNEL")
public class ChannelThread extends Thread {

    private Integer adminId;
    private boolean isPublic;

    public ChannelThread() {
        super();
    }

    public ChannelThread(String threadName, Integer adminId, boolean isPublic) {
        super(threadName);
        this.adminId = adminId;
        this.isPublic = isPublic;
    }

    public Integer getAdminId() {
        return adminId;
    }

    public void setAdminId(Integer adminId) {
        this.adminId = adminId;
    }

    public boolean isPublic() {
        return isPublic;
    }

    public void setPublic(boolean aPublic) {
        isPublic = aPublic;
    }

    @Override
    public boolean validateListeningPermissions(int userId) {
        if(isPublic) return true;
        return false;
    }

    @Override
    public void validateMessagingPermissions(int senderId) throws GeneralException {
        if (senderId != this.adminId) {
            throw new GeneralException("401:Not Authorized to send message of this channel");
        }
    }
}