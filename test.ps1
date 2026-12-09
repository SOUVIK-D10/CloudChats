for i in {1..12}; do
  echo "--- Request $i ---"
  curl -i -s -X POST http://localhost:8080/api/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"test@example.com","password":"secret"}' | grep -E "HTTP/|X-RateLimit-Remaining|Retry-After"
done