# Security Review Summary

Review date: 2026-12-03

## Finding Summary

| # | Severity | File | Lines | Vulnerability | Confidence |
|---|----------|------|-------|---------------|------------|
| 1 | 🟡 MEDIUM | cloudchat-backend/src/main/java/com/sopvlight/cloudchat_backend/Users/Controller/UserController.java | 42-78 | Login and refresh endpoints do not enforce DTO validation; validation annotations on auth DTOs are not activated without `@Valid`. | 8/10 |
| 2 | 🟡 MEDIUM | cloudchat-backend/src/main/java/com/sopvlight/cloudchat_backend/Users/Controller/UserController.java | 56-74 | Refresh accepts a token from either the HttpOnly cookie or a JSON request body; the body fallback is unnecessary and can expose a token to application/network logs or scripts. | 8/10 |
| 3 | 🟡 MEDIUM | cloudchat-backend/src/main/java/com/sopvlight/cloudchat_backend/Security/Config/SecurityConfig.java; Users/Controller/UserController.java | 35-58; 42-78 | Login, registration, and refresh have no rate limiting or brute-force protection. | 8/10 |
| 4 | 🟡 MEDIUM | cloudchat-backend/src/main/java/com/sopvlight/cloudchat_backend/Message/DTO/SendMessageDTO.java; Message/Controller/MessageController.java | 3-6; 38-50 | Message content and thread IDs have no validation or length limits, permitting oversized writes and database abuse. | 7/10 |
| 5 | 🟡 MEDIUM | cloudchat-backend/src/main/resources/application.yaml | 43-47 | DEBUG logging remains enabled and logs are retained in the application directory. | 9/10 |
| 6 | 🟡 MEDIUM | cloudchat-backend/src/main/java/com/sopvlight/cloudchat_backend/WebSockets/Config/WebSocketConfig.java | 48-60 | WebSocket endpoint registration exceptions are caught and printed, potentially allowing startup to continue with the WebSocket endpoint missing. | 6/10 |
| 7 | ⚪ LOW | cloudchat-frontend-web/src/config.ts | 4,12 | Localhost HTTP/WS URLs remain as frontend fallbacks and could be used accidentally when environment variables are missing. | 7/10 |

No confirmed CRITICAL or HIGH finding remains in the reviewed areas.

## Verified Fixes

- Wildcard STOMP subscriptions and direct broker `SEND` publishes are blocked.
- WebSocket `CONNECT` requires a valid JWT.
- Thread and message REST paths verify participant membership.
- Direct-message repository queries are scoped to the requested thread and participant.
- Refresh tokens are SHA-256 hashed before PostgreSQL storage.
- Refresh tokens are returned in an HttpOnly, Secure-configurable cookie.
- Access/refresh tokens are not persisted in frontend local storage.
- Authentication token response logging is disabled.
- SQL query output is disabled.
- JPA schema mode uses `validate` instead of `update`.
- CORS and WebSocket origin patterns are now configurable.
- Frontend API and WebSocket URLs use environment configuration instead of a fixed ngrok URL.
- Login and registration passwords and usernames have validation constraints at the DTO level, but those constraints are not yet activated at the controllers.

## Remaining Release Work

1. Add `@Valid` to auth and message request DTO parameters and add message limits.
2. Accept refresh tokens only through the HttpOnly cookie.
3. Add rate limiting for login, registration, and refresh operations.
4. Use production profile logging levels and disable debug/log-file capture of sensitive request data.
5. Remove the WebSocket configuration exception catch so registration failures fail startup.
6. Remove localhost fallback URLs or require explicit environment configuration for production builds.
7. Configure exact production CORS/WebSocket origins and verify `Secure`, `SameSite`, database, JWT, refresh-token, Redis, and cookie environment variables.
8. Add integration tests for auth, refresh/logout, REST authorization, and STOMP subscriptions.

The current backend test run could not complete because the test environment's configured PostgreSQL password was rejected. This is an environment/test configuration failure, not a database application query finding.
