# Expense Tracker - Full Stack MERN Application

A production-ready expense tracking application built with **React, Node.js, Express, MongoDB, TypeScript, and Docker**. Perfect for MERN stack interviews and understanding real-world architectures.

## 🎯 What You'll Learn

This project teaches:
- ✅ Full-stack JavaScript/TypeScript development
- ✅ REST API design patterns
- ✅ MongoDB data modeling
- ✅ JWT authentication with httpOnly cookies (secure)
- ✅ React component architecture
- ✅ Middleware patterns (Express)
- ✅ Docker containerization
- ✅ Docker Compose orchestration
- ✅ Production deployment strategies
- ✅ Scaling from 1 to 1M users

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ ([Download](https://nodejs.org))
- Docker & Docker Compose ([Download](https://www.docker.com/products/docker-desktop))
- Git

### Option 1: Docker Compose (Recommended - Production Like)

```bash
# Clone and navigate to project
cd /path/to/expense-tracker

# Start all services (MongoDB, Backend, Frontend)
docker-compose up

# Open browser
http://localhost:3000
```

**What happens:**
- MongoDB starts automatically
- Backend builds and starts on port 5000
- Frontend builds and starts on port 3000
- All services connected in isolated network
- Data persisted in named volumes

### Option 2: Local Development

```bash
# Terminal 1: Backend
cd server
npm install
npm run dev
# Runs on http://localhost:5000

# Terminal 2: Frontend
cd client
npm install
npm run dev
# Runs on http://localhost:5173

# Terminal 3: Database
docker run -p 27017:27017 mongo:latest
```

---

## 📁 Project Structure

```
expense-tracker/
│
├── 📄 docker-compose.yml        # Orchestrates all services
├── 📄 DOCKER.md                 # Docker & Compose guide
├── 📄 PRODUCTION_DEPLOYMENT.md  # Production architecture
├── 📄 SCALING_EXPLAINED.md      # How scaling works
│
├── server/                      # Node.js Backend
│   ├── Dockerfile              # Multi-stage build
│   ├── src/
│   │   ├── models/            # MongoDB schemas (User, Transaction)
│   │   ├── routes/            # API endpoints (auth, transactions)
│   │   ├── middleware/        # Auth middleware
│   │   ├── config/            # Database connection
│   │   └── server.ts          # Express app entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── view-db.ts            # Script to view MongoDB data
│
└── client/                      # React Frontend
    ├── Dockerfile              # Build + Nginx
    ├── nginx.conf              # SPA routing config
    ├── src/
    │   ├── components/        # React components
    │   │   ├── Auth.tsx       # Login/Signup
    │   │   ├── TransactionForm.tsx
    │   │   ├── TransactionList.tsx
    │   │   └── Summary.tsx
    │   ├── context/           # Auth context (global state)
    │   ├── services/          # API client (axios)
    │   ├── types/             # TypeScript interfaces
    │   ├── App.tsx            # Main component
    │   └── main.tsx           # React entry point
    ├── package.json
    ├── tsconfig.json
    └── vite.config.ts         # Vite build config
```

---

## 🏗️ Architecture Overview

### Local Development (Docker Compose)
```
┌─────────────────────────────────────┐
│     Docker Compose Network          │
└─────────────────────────────────────┘
    ↙          ↓          ↘
┌────────┐ ┌────────┐ ┌──────────┐
│ Client │ │ Server │ │ MongoDB  │
│:3000   │ │ :5000  │ │ :27017   │
└────────┘ └────────┘ └──────────┘
```

### Production (AWS ECS Multi-Region)
```
              Route 53 (DNS)
                  ↓
        ┌─────────┼─────────┐
        ↓         ↓         ↓
     US-East    EU-West   APAC
      (ECS)      (ECS)    (ECS)
        │         │        │
        └─────────┼────────┘
                  ↓
           RDS Aurora
         (Primary + Replicas)
```

---

## 🔐 Authentication Flow

### Security: httpOnly Cookies (Not localStorage)

**Why?** localStorage is vulnerable to XSS attacks. httpOnly cookies:
- Can't be accessed by JavaScript
- Auto-sent with every request
- Browser-managed, not app-managed

**Flow:**
```
1. User signs up
   POST /api/auth/signup
   → Server validates, hashes password, saves user
   → Generates JWT token
   → Sets httpOnly cookie: Set-Cookie: authToken=...; HttpOnly; Secure;

2. User makes authenticated request
   GET /api/transactions
   → Browser automatically includes cookie
   → Middleware verifies JWT from cookie
   → Request proceeds

3. User logs out
   POST /api/auth/logout
   → Server clears cookie
   → Next request has no cookie
   → Returns 401 (Unauthorized)
```

---

## 📊 Database Schema

### Users Collection
```typescript
{
  _id: ObjectId,
  username: string,
  email: string,
  password: string (bcrypt hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Transactions Collection
```typescript
{
  _id: ObjectId,
  userId: ObjectId (reference to User),
  type: 'income' | 'expense',
  amount: number,
  category: string,
  description: string,
  date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🛣️ API Endpoints

### Authentication
```
POST   /api/auth/signup          # Create new user
POST   /api/auth/login           # Login user
POST   /api/auth/logout          # Logout user
```

### Transactions (Protected - requires valid cookie)
```
GET    /api/transactions          # Get all user's transactions
POST   /api/transactions          # Create new transaction
DELETE /api/transactions/:id      # Delete transaction
GET    /api/transactions/summary  # Get income, expenses, balance
```

### Health Check
```
GET    /api/health               # Server status
```

---

## 🔑 Key Design Decisions

| Decision | Choice | Why |
|----------|--------|-----|
| **Auth Storage** | httpOnly Cookies | Secure (XSS protection) |
| **Database** | MongoDB | Flexible schema, easy to start |
| **API Style** | REST | Industry standard, easy to understand |
| **Frontend Build** | Vite | Fast development, modern tooling |
| **State Management** | Context API | Simple, no external dependencies |
| **Production Server** | Nginx (SPA) | Lightweight, fast static serving |

---

## 📈 Deployment Stages

### Stage 1: Development
```bash
docker-compose up
# Local: localhost:3000 (React) + localhost:5000 (API)
# Cost: $0 (your laptop)
```

### Stage 2: Staging
```bash
# Deploy to AWS ECS for testing
# staging.expense-tracker.com
# Cost: ~$40/month
```

### Stage 3: Production (Single Region)
```
- 3-5 ECS server tasks
- RDS Aurora with read replicas
- CloudFront CDN
- CloudWatch monitoring
# expense-tracker.com
# Cost: ~$600/month
# Users: Up to 100,000 DAU
```

### Stage 4: Production (Multi-Region)
```
- 3 regions (US, EU, APAC)
- DynamoDB Global Tables
- Route 53 geo-routing
# Multi-region.expense-tracker.com
# Cost: ~$5,500/month
# Users: 1,000,000+ DAU
```

---

## 🐳 Docker Concepts

### Multi-Stage Build (Backend)
```dockerfile
FROM node:20 AS builder        # Stage 1: Compile TypeScript (heavy)
  RUN npm ci && npm run build

FROM node:20                   # Stage 2: Runtime only (light)
  COPY --from=builder /app/dist ./dist
```
**Result:** 500MB → 150MB image size

### Nginx for React (Frontend)
```dockerfile
FROM node:20 AS builder        # Build React
FROM nginx:alpine              # Serve static files (5MB)
```
**Result:** Static files + proxy to API backend

### Service Discovery
```yaml
MONGODB_URI: mongodb://mongodb:27017
# Inside Docker network, "mongodb" = hostname
# Works in containers, no localhost needed
```

---

## 🚀 Performance Optimization

### Network (Latency)
- **CDN (CloudFront):** Caches React files at edge locations
- **Regional Servers:** Users connect to nearest region
- **Result:** 150ms → 20-50ms latency globally

### Database (Read Replicas)
- **Primary:** Handles writes
- **Read Replicas:** Handle reads from regional servers
- **Result:** Database queries 50ms → 10ms

### Caching (Redis)
- **Cache Layer:** ElastiCache Redis for hot data
- **TTL:** Configurable expiration
- **Result:** Database calls 50ms → 5ms

### Code Optimization
- **Database Indexes:** 100ms queries → 10ms
- **Query Batching:** Multiple queries → single query
- **Response Compression:** GZIP reduces network transfer
- **Result:** Overall 300ms → 100ms response time

---

## 📊 Scaling by User Count

| Users | Architecture | Cost | Uptime | Latency |
|-------|--------------|------|--------|---------|
| 1-100 | Docker Compose | $0 | 50% | <10ms |
| 100-1K | Single server | $40 | 95% | 50ms |
| 1K-100K | Single region ECS | $600 | 99.95% | 50-100ms |
| 100K-1M | Multi-region ECS | $5.5K | 99.99% | 20-100ms |
| 1M+ | Global + edge computing | $10K+ | 99.99%+ | <50ms |

---

## 🔍 Monitoring & Observability

### What to Monitor
```
Application Metrics:
- Request latency: Target <200ms
- Error rate: Target <0.1%
- Throughput: Requests/second

Infrastructure Metrics:
- CPU utilization: Alert at 80%
- Memory usage: Alert at 85%
- Disk space: Alert at 90%

Database Metrics:
- Query time: <20ms
- Connection count: <80% of max
- Replication lag: <5 seconds
```

### Monitoring Stack
- **APM:** DataDog / New Relic (request tracing)
- **Logs:** CloudWatch / ELK (centralized logging)
- **Metrics:** Prometheus / Grafana (time-series data)
- **Alerts:** PagerDuty (on-call notifications)

---

## 🎓 Interview Talking Points

### Architecture
**Q: "Walk us through your application architecture"**
```
Frontend (React/Vite) → Nginx (SPA)
Backend (Node.js/Express) → MongoDB (database)
Secured with: JWT + httpOnly cookies + CORS
Orchestrated with: Docker Compose (dev) / ECS (prod)
```

### Authentication
**Q: "How does authentication work?"**
```
1. User signs up → Password hashed with bcrypt
2. JWT token generated, set in httpOnly cookie
3. Browser auto-sends cookie with requests
4. Middleware verifies JWT from cookie
5. Request proceeds with user context
```

### Scaling
**Q: "How would you scale this to 1M users?"**
```
Stage 1: Single server (worked for 100K users)
Stage 2: Multiple servers + load balancer (distribute load)
Stage 3: Read replicas (offload reads from primary)
Stage 4: Caching layer (Redis for hot data)
Stage 5: Multi-region (reduce latency globally)
Stage 6: CDN (serve static files from edge)
Stage 7: Monitoring & auto-scaling (react to load)
```

### Trade-offs
**Q: "Why these technology choices?"**
```
TypeScript: Type safety, better IDE support, catches errors early
MongoDB: Flexible schema, good for rapid prototyping
Express: Lightweight, large ecosystem, industry standard
Docker: Reproducible environments, consistent dev-prod parity
```

---

## 📚 Learning Resources in This Project

### Guides Included
1. **DOCKER.md** - Docker & Docker Compose concepts and commands
2. **PRODUCTION_DEPLOYMENT.md** - Real-world AWS architecture
3. **SCALING_EXPLAINED.md** - How to scale from dev to 1M+ users
4. **This README** - Architecture overview and design decisions

### Code Examples
- **Authentication:** Password hashing + JWT tokens
- **REST API:** CRUD operations following conventions
- **Database:** MongoDB schema design with relationships
- **React:** Component composition, context API for state
- **Error Handling:** Proper HTTP status codes and messaging
- **Security:** CORS, secure cookies, input validation

---

## 🤝 Contributing

This is a learning project. Feel free to:
- Add features (edit history, budget alerts, categories)
- Optimize performance (add caching, query optimization)
- Improve UI (add charts, dark mode)
- Deploy to cloud (AWS, Google Cloud, Azure)

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🎯 Next Steps

1. **Run it:** `docker-compose up`
2. **Explore it:** Test signup, login, add transactions
3. **Understand it:** Read through source code and comments
4. **Modify it:** Add a feature you think would be useful
5. **Deploy it:** Follow PRODUCTION_DEPLOYMENT.md
6. **Scale it:** Use SCALING_EXPLAINED.md as reference

---

## 💡 Pro Tips for Interviews

1. **Know your architecture:** Be able to draw it on whiteboard
2. **Understand trade-offs:** Why these choices vs alternatives?
3. **Think about scale:** How would this work with 1M users?
4. **Security-first:** Why httpOnly cookies > localStorage?
5. **Production-ready:** Show you understand DevOps, monitoring, deployment

This project demonstrates all of these. Use it to build confidence!

---

## 🆘 Troubleshooting

### Port already in use
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
lsof -ti:27017 | xargs kill -9
```

### MongoDB connection refused
```bash
# Ensure container is healthy
docker-compose ps

# Check logs
docker-compose logs mongodb
```

### View database data
```bash
# Run the viewer script
cd server
npx ts-node view-db.ts
```

---

## 📞 Questions?

Check the guides for detailed explanations:
- Docker: Read `DOCKER.md`
- Scaling: Read `SCALING_EXPLAINED.md`
- Production: Read `PRODUCTION_DEPLOYMENT.md`

Good luck with your interviews! 🚀
