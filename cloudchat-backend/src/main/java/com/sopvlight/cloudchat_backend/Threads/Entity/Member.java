package com.sopvlight.cloudchat_backend.Threads.Entity;

import com.sopvlight.cloudchat_backend.Threads.Enums.MemberRoles;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "members_table")
public class Member {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @SuppressWarnings("unused")
    private Integer userId;
    @SuppressWarnings("unused")
    private Long threadId;

    @Enumerated(EnumType.STRING)
    private MemberRoles role;
    private boolean isMuted = false;
    private boolean canPinMessages = false;
    public Member() {}
    public Member(Long id, Integer userId, MemberRoles role) {
        this.id = id;
        this.userId = userId;
        this.role = role;
        this.isMuted = false;
        this.canPinMessages = false;
    }
    public Member promote(){
        if(this.role==MemberRoles.GENERAL){
            this.role=MemberRoles.ADMIN;
            this.canPinMessages=true;
        }
        return this;
    }
    public Member demote(){
        if(this.role==MemberRoles.ADMIN){
            this.role=MemberRoles.GENERAL;
            this.canPinMessages=false;
        }
        return this;
    }
    public boolean isCanPinMessages() {
        return canPinMessages;
    }
    public boolean isMuted() {
        return isMuted;
    }
    public void setCanPinMessages(boolean canPinMessages) {
        this.canPinMessages = canPinMessages;
    }
    public void setMuted(boolean isMuted) {
        this.isMuted = isMuted;
    }
}
