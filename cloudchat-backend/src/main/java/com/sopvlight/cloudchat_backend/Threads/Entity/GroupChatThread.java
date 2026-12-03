package com.sopvlight.cloudchat_backend.Threads.Entity;

import java.time.LocalDateTime;

import com.sopvlight.cloudchat_backend.Exception.GeneralException;

import jakarta.persistence.DiscriminatorValue;
import jakarta.persistence.Entity;

@Entity
@DiscriminatorValue("GROUP")
public class GroupChatThread extends Thread {

    private int creatorId;

    private boolean onlyAdminsCanPost;
    private boolean allowMemberInvites;
    private boolean viewHistoryBeforeJoin;

    private String groupIconUrl;
    private String description;

    LocalDateTime updatedAt;

    public GroupChatThread() {
        super();
    }

    public GroupChatThread(String threadName, int creatorId, String description) {
        super(threadName);
        this.creatorId = creatorId;
        this.allowMemberInvites=false;
        this.onlyAdminsCanPost=false;
        this.viewHistoryBeforeJoin=true;
        this.description=description;
        this.groupIconUrl=null;
    }

    public int getCreatorId() {
        return creatorId;
    }

    public void setCreatorId(int creatorId) {
        this.creatorId = creatorId;
    }

    public boolean isAllowMemberInvites() {
        return allowMemberInvites;
    }

    public boolean isOnlyAdminsCanPost() {
        return onlyAdminsCanPost;
    }

    public boolean isViewHistoryBeforeJoin() {
        return viewHistoryBeforeJoin;
    }

    public String getGroupIconUrl() {
        return groupIconUrl;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    public String getDescription() {
        return description;
    }

    public void setAllowMemberInvites(boolean allowMemberInvites) {
        this.allowMemberInvites = allowMemberInvites;
    }
    public void setOnlyAdminsCanPost(boolean onlyAdminsCanPost) {
        this.onlyAdminsCanPost = onlyAdminsCanPost;
    }
    public void setViewHistoryBeforeJoin(boolean viewHistoryBeforeJoin) {
        this.viewHistoryBeforeJoin = viewHistoryBeforeJoin;
    }
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
    public void setGroupIconUrl(String groupIconUrl) {
        this.groupIconUrl = groupIconUrl;
    }
    public void setDescription(String description) {
        this.description = description;
    }

    @Override
    public boolean validateListeningPermissions(int userId) {
        return false;
    }

    @Override
    public void validateMessagingPermissions(int senderId) throws GeneralException {
        
    }
}