package com.sopvlight.cloudchat_backend.Users.Controller;

import java.time.Duration;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.sopvlight.cloudchat_backend.Security.Auth.AuthErrors.AuthorizationFailureException;
import com.sopvlight.cloudchat_backend.Exception.GeneralException;
import com.sopvlight.cloudchat_backend.Security.Auth.Model.UserData;
import com.sopvlight.cloudchat_backend.Users.DTO.SignInDTO;
import com.sopvlight.cloudchat_backend.Users.DTO.SignUpDTO;
import com.sopvlight.cloudchat_backend.Users.DTO.TokenDTO;
import com.sopvlight.cloudchat_backend.Users.Service.UserService;

import jakarta.validation.Valid;
@RestController
@RequestMapping("/api/auth")
public class UserController {
    private final UserService service;
    private final boolean secureCookie;
    private final String sameSitePolicy;
    private final long maxAge;
    @Autowired
    public UserController(UserService service, 
    @Value("${software.cookie.secure:true}") boolean secureCookie, 
    @Value("${software.cookie.sameSite:Lax}") String sameSitePolicy,
    @Value("${software.cookie.maxAge:36000000}") long maxAge){
        this.service=service;
        this.secureCookie=secureCookie;
        this.sameSitePolicy=sameSitePolicy;
        this.maxAge=maxAge;
    }
    @PostMapping("/register")
    public ResponseEntity<TokenDTO> registerUser(@AuthenticationPrincipal UserData details, @Valid @RequestBody SignUpDTO user) throws GeneralException{
        return new ResponseEntity<>(service.register(user));
    }
    @PostMapping("/login")
    public ResponseEntity<TokenDTO> loginUser(@Valid @RequestBody SignInDTO user) throws AuthorizationFailureException{
        TokenDTO dto = service.login(user);
        ResponseCookie cookie = buildRefreshCookie(dto.refreshToken(), Duration.ofMillis(maxAge));
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(dto);
    }
    @PostMapping("/refresh")
    public ResponseEntity<TokenDTO> refreshUser(
        @CookieValue(value = "refresh_token", required = false) String cookieToken
        ) throws AuthorizationFailureException{
        String token = (cookieToken != null && !cookieToken.isBlank())
                ? cookieToken
                : null;

        if (token == null || token.isBlank()) {
            throw new AuthorizationFailureException("Missing refresh token");
        }
        TokenDTO dto = service.refresh(token);
        ResponseCookie cookie = buildRefreshCookie(dto.refreshToken(), Duration.ofMillis(maxAge));
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body(dto);
    }
    @PostMapping("/logout")
    public ResponseEntity<TokenDTO> logoutUser(@AuthenticationPrincipal UserDetails uds) throws AuthorizationFailureException{
        service.endSession(uds);
        ResponseCookie cleared = buildRefreshCookie("", Duration.ZERO);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cleared.toString())
                .build();
    }
    private ResponseCookie buildRefreshCookie(String value, Duration maxAge) {
        return ResponseCookie.from("refresh_token", value)
                .httpOnly(true)
                .secure(secureCookie)
                .sameSite(sameSitePolicy)
                .path("/api/auth")
                .maxAge(maxAge)
                .build();
    }
}
