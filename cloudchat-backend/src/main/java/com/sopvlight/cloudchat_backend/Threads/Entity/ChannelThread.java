package com.sopvlight.cloudchat_backend.Threads.Entity;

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
}