package com.sopvlight.cloudchat_backend.Threads.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sopvlight.cloudchat_backend.Exception.GeneralException;
import com.sopvlight.cloudchat_backend.Security.Auth.Model.UserData;
import com.sopvlight.cloudchat_backend.Threads.DTO.DirectMessageThreadLightDTO;
import com.sopvlight.cloudchat_backend.Threads.DTO.DirectMessageThreadHeavyDTO;
import com.sopvlight.cloudchat_backend.Threads.Service.DirectMessageThreadService;

@RestController
@RequestMapping("/api/private")
public class DirectMessageThreadController {
    private DirectMessageThreadService service;
    @Autowired
    public DirectMessageThreadController(DirectMessageThreadService service){
        this.service=service;
    }

    @PostMapping("/connect/{username}")
    public ResponseEntity<Long> createChat(@AuthenticationPrincipal UserData user, @PathVariable String username ) throws GeneralException{
        Long threadId = service.createPrivateThread(user.getUserId(), user.getUniqueName(), username);
        return new ResponseEntity<>(threadId,HttpStatus.CREATED);
    }   
    @GetMapping("/get/all")
    public ResponseEntity<List<DirectMessageThreadLightDTO>> getAll(@AuthenticationPrincipal UserData user){
        List<DirectMessageThreadLightDTO> list = service.getAllChats(user.getUserId());
        return new ResponseEntity<>(list,HttpStatus.OK);
    }
    @GetMapping("/open/{threadId}")
    public ResponseEntity<DirectMessageThreadHeavyDTO> getChatById(@AuthenticationPrincipal UserData user, @PathVariable Long threadId) throws GeneralException{
        DirectMessageThreadHeavyDTO dto = service.getChatById(user.getUserId(), threadId);
        return new ResponseEntity<>(dto,HttpStatus.OK);
    } 
}
