# 🚀 Iminds Platform Setup Guide

## Prerequisites

Before setting up the platform, ensure you have the following installed:

### Required Software
- **Node.js** (v18.17 or higher) - [Download](https://nodejs.org/)
- **PostgreSQL** (v14 or higher) - [Download](https://www.postgresql.org/download/)
- **Redis** (v6 or higher) - [Download](https://redis.io/download)
- **Git** - [Download](https://git-scm.com/)

### Optional (for production)
- **Docker** - [Download](https://www.docker.com/)
- **Docker Compose** - [Download](https://docs.docker.com/compose/)

## 🛠️ Tech Stack Setup

### 1. Database Setup (PostgreSQL)

#### Option A: Local Installation
```bash
# Install PostgreSQL (macOS with Homebrew)
brew install postgresql@14
brew services start postgresql@14

# Create database
createdb iminds
```

#### Option B: Docker (Recommended)
```bash
# Create docker-compose.yml for local development
docker-compose up -d postgres redis
```

### 2. Redis Setup

#### Option A: Local Installation
```bash
# Install Redis (macOS with Homebrew)
brew install redis
brew services start redis
```

#### Option B: Docker
```bash
# Already included in docker-compose.yml
```

### 3. Environment Configuration

1. **Copy environment file:**
```bash
cp env.example .env
```

2. **Update `.env` with your actual values:**
   - Database credentials
   - API keys for services
   - JWT secrets
   - Payment gateway credentials

### 4. Install Dependencies

```bash
# Install all dependencies
npm install

# Install dependencies for each package
npm run install:all
```

### 5. Database Migration

```bash
# Generate Prisma client
npm run db:generate

# Run database migrations
npm run db:migrate

# Seed the database (optional)
npm run db:seed
```

## 🔑 Required API Keys & Services

### Essential Services (Phase 1)
1. **Authentication**: Clerk, Auth0, or Supabase Auth
2. **Database**: PostgreSQL (local or cloud)
3. **File Storage**: Cloudflare R2 or AWS S3
4. **Payments**: Razorpay (primary), Cashfree (backup)

### Optional Services (Phase 2+)
1. **Video Streaming**: Mux or Vimeo OTT
2. **Notifications**: WhatsApp Business API, MSG91 SMS
3. **Live Classes**: Zoom API or Jitsi
4. **Analytics**: Google Analytics, Facebook Pixel

## 🚀 Quick Start

1. **Clone and setup:**
```bash
git clone <your-repo>
cd Iminds
cp env.example .env
```

2. **Start services:**
```bash
# Start database and Redis
docker-compose up -d

# Install dependencies
npm install

# Setup database
npm run db:setup

# Start development servers
npm run dev
```

3. **Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Database: localhost:5432
- Redis: localhost:6379

## 📁 Project Structure

```
Iminds/
├── apps/
│   └── web/                 # Next.js frontend
├── packages/
│   ├── shared/             # Shared types and utilities
│   ├── ui/                 # Reusable UI components
│   └── database/           # Prisma schema and client
├── services/
│   └── api/                # NestJS backend (to be created)
├── docker-compose.yml      # Local development services
├── .env                    # Environment variables
└── SETUP.md               # This file
```

## 🔧 Development Commands

```bash
# Start all services
npm run dev

# Start specific service
npm run dev:web          # Frontend only
npm run dev:api          # Backend only
npm run dev:db           # Database only

# Database commands
npm run db:generate      # Generate Prisma client
npm run db:migrate       # Run migrations
npm run db:seed          # Seed database
npm run db:reset         # Reset database

# Build commands
npm run build           # Build all packages
npm run build:web       # Build frontend
npm run build:api       # Build backend

# Testing
npm run test            # Run all tests
npm run test:web        # Test frontend
npm run test:api        # Test backend
```

## 🐳 Docker Setup (Optional)

Create `docker-compose.yml` for local development:

```yaml
version: '3.8'
services:
  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: iminds
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:6-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

## 🔐 Security Checklist

- [ ] Change all default passwords
- [ ] Use strong JWT secrets (32+ characters)
- [ ] Enable HTTPS in production
- [ ] Configure CORS properly
- [ ] Set up rate limiting
- [ ] Enable database encryption
- [ ] Use environment variables for secrets
- [ ] Regular security updates

## 📞 Support

If you encounter any issues during setup:

1. Check the logs: `npm run logs`
2. Verify environment variables
3. Ensure all services are running
4. Check database connectivity
5. Review the troubleshooting section

## 🎯 Next Steps

After successful setup:
1. Configure authentication service
2. Set up payment gateway
3. Configure file storage
4. Set up video streaming
5. Configure notifications
6. Deploy to production

---

**Happy Coding! 🚀**
