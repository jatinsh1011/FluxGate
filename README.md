# FluxGate – Custom Reverse Proxy & Load Balancer

FluxGate is a production-style reverse proxy built from scratch using Node.js.  
It acts as a single entry point for multiple backend services and provides
load balancing, health checks, rate limiting, metrics, and fault tolerance —
similar to NGINX / AWS ALB / API Gateway.

---

## 🏗️ Architecture

Client → FluxGate (Proxy) → Backend Services (x3)

FluxGate responsibilities:
- Reverse proxy (streaming)
- Load balancing (round-robin)
- Health checks & auto failover
- Redis-based rate limiting
- Metrics & observability
- Dockerized microservices setup

---

## ✨ Features

### 🔁 Reverse Proxy
- Streams requests/responses using Node.js `http` module
- No buffering (high performance)
- Single public entry point

### ⚖️ Load Balancing
- Round-robin strategy
- Automatically skips unhealthy backends
- Self-healing when backend recovers

### 🩺 Health Checks
- Periodic `/health` ping to backends
- Backend marked UP/DOWN dynamically
- Zero user-visible downtime

### 🚦 Rate Limiting (Redis)
- 10 requests / 10 seconds per IP
- Redis-based distributed limiter
- Automatic reset using TTL
- Protects system from abuse

### 📊 Metrics & Observability
- Exposes `/ _metrics` endpoint
- Tracks:
  - total requests
  - errors
  - active connections
  - backend health

### 🐳 Dockerized Setup
- Proxy, backends, Redis run in containers
- Private Docker network
- One-command startup

---

## 🚀 Getting Started

### Prerequisites
- Docker
- Docker Compose

---

### ▶️ Start the system
```bash
docker compose up
🌐 Test proxy
curl localhost:8080

📊 View metrics
curl localhost:8080/_metrics

🚫 Test rate limiting
for i in {1..15}; do curl -i localhost:8080; done


Expected:

429 Too Many Requests

🩺 Kill a backend (test failover)
docker stop fluxgate-backend2-1


Proxy continues serving traffic from other backends.

🧠 Inspect Redis
docker exec -it fluxgate-redis-1 redis-cli

MONITOR

📁 Project Structure
fluxgate/
 ├── proxy/        # Reverse proxy + gateway
 ├── backend/      # Dummy backend services
 ├── redis/        # Rate limiter store
 └── docker-compose.yml

🧠 Concepts Implemented

Reverse proxying

Streaming I/O

Load balancing algorithms

Health checking & self-healing

Distributed rate limiting

Docker networking

Observability

Fault tolerance

Microservices architecture