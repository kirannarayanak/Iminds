# 🚀 Quick Start - Essential Services Only

## 🎯 Phase 1: Get Running (5 minutes)

These are the **MINIMUM** services needed to get the platform running:

### 1. Database (PostgreSQL) - REQUIRED
```bash
# Option A: Local (Easiest)
brew install postgresql@14
brew services start postgresql@14
createdb iminds

# Option B: Docker (If you have Docker)
docker-compose up -d postgres
```

### 2. Redis (Caching) - REQUIRED
```bash
# Option A: Local
brew install redis
brew services start redis

# Option B: Docker
docker-compose up -d redis
```

### 3. Generate Security Keys - REQUIRED
```bash
# Run this to generate JWT secrets
openssl rand -base64 32
openssl rand -base64 32
openssl rand -base64 24
```

## 🎯 Phase 2: Core Features (15 minutes)

### 4. Authentication (Clerk) - HIGH PRIORITY
1. Go to [clerk.com](https://clerk.com)
2. Sign up (free)
3. Create app: "Iminds"
4. Copy API keys

### 5. File Storage (Cloudflare R2) - HIGH PRIORITY
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Sign up (free)
3. Go to R2 Object Storage
4. Create bucket: "iminds-storage"
5. Get API tokens

## 🎯 Phase 3: Business Features (30 minutes)

### 6. Payments (Razorpay) - MEDIUM PRIORITY
1. Go to [razorpay.com](https://razorpay.com)
2. Sign up for business account
3. Complete KYC
4. Get test API keys

### 7. Video Streaming (Mux) - MEDIUM PRIORITY
1. Go to [mux.com](https://mux.com)
2. Sign up (free tier)
3. Get API tokens

## 🎯 Phase 4: Advanced Features (Later)

### 8. Notifications (WhatsApp/SMS/Email)
### 9. Live Classes (Zoom)
### 10. Analytics (Google Analytics)

---

## 🚀 One-Command Setup

Run this to get started immediately:

```bash
./setup-env.sh
```

This will:
- ✅ Create .env file
- ✅ Start PostgreSQL + Redis
- ✅ Install all dependencies
- ✅ Generate JWT secrets
- ✅ Set up database

---

## 📝 Your .env File Should Look Like This

```env
# Essential (Phase 1)
NODE_ENV=development
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/iminds?schema=public"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="your-generated-secret"
JWT_REFRESH_SECRET="your-generated-secret"
ENCRYPTION_KEY="your-generated-key"

# High Priority (Phase 2)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
CLOUDFLARE_R2_ACCESS_KEY_ID="your-r2-key"
CLOUDFLARE_R2_SECRET_ACCESS_KEY="your-r2-secret"
CLOUDFLARE_R2_BUCKET="iminds-storage"

# Medium Priority (Phase 3)
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="your-razorpay-secret"
MUX_TOKEN_ID="your-mux-token"
MUX_TOKEN_SECRET="your-mux-secret"
```

---

## ✅ Test Your Setup

```bash
# 1. Start services
docker-compose up -d

# 2. Test database
cd packages/database
npx prisma db push

# 3. Start frontend
cd apps/web
npm run dev

# 4. Start backend
cd services/api
npm run start:dev
```

---

## 🆘 Need Help?

1. **Database issues**: Check if PostgreSQL is running
2. **Redis issues**: Check if Redis is running  
3. **Auth issues**: Verify Clerk API keys
4. **Storage issues**: Check Cloudflare R2 credentials

**Full guide**: See `ENV_SETUP_GUIDE.md` for detailed instructions!
