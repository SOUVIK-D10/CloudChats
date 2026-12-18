package com.sopvlight.cloudchat_backend.WebSockets.Config;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

import com.sopvlight.cloudchat_backend.Security.Auth.Filter.SubscriptionSecurityInterceptor;
import com.sopvlight.cloudchat_backend.Security.Auth.Filter.WebSocketAuthInterceptor;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    private final SubscriptionSecurityInterceptor subscriptionSecurityInterceptor;
    private final WebSocketAuthInterceptor authInterceptor;
    private final List<String> allowedOrigins;

    @Autowired
    public WebSocketConfig(
            SubscriptionSecurityInterceptor subscriptionSecurityInterceptor,
            WebSocketAuthInterceptor authInterceptor,
            @Value("${software.cors.mode:production}") String corsMode,
            @Value("${software.cors.production-origin:https://fluffy-lolly-682538.netlify.app}") String productionOrigin) {
        this.subscriptionSecurityInterceptor = subscriptionSecurityInterceptor;
        this.authInterceptor = authInterceptor;
        if ("production".equals(corsMode)) {
            this.allowedOrigins = new ArrayList<>();
            this.allowedOrigins.add(productionOrigin);
        } else if ("development".equals(corsMode)) {
            this.allowedOrigins = new ArrayList<>();
            this.allowedOrigins.add("http://localhost:5173");
            this.allowedOrigins.add("http://localhost:5174");
            this.allowedOrigins.add("http://localhost:5175");
            this.allowedOrigins.add("http://10.127.161.198:5173");
            this.allowedOrigins.add("https://*.trycloudflare.com");
            this.allowedOrigins.add("http://*.trycloudflare.com");
        } else {
            this.allowedOrigins = List.of();
        }
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        try{
             registry.addEndpoint("/ws-chat")
                .setAllowedOriginPatterns(allowedOrigins.toArray(new String[0]))
                // .withSockJS()
                ;
        }
        catch(Exception e){
            System.out.println("Error in WebSocketConfig: " + e.getMessage());
            throw e;
        }
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        registry.enableSimpleBroker("/topic");
        registry.setApplicationDestinationPrefixes("/app");
    }

    // THIS IS THE NEW PART: Registering the interceptor
    @Override
    public void configureClientInboundChannel(ChannelRegistration registration) {
        registration.interceptors(authInterceptor);
        registration.interceptors(subscriptionSecurityInterceptor);
    }
}