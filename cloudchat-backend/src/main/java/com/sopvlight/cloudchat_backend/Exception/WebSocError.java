package com.sopvlight.cloudchat_backend.Exception;

public class WebSocError extends Exception {
    public WebSocError(String message) {
        super(message);
    }
    public WebSocError(){
        super("WebSocket Error");
    }
}
