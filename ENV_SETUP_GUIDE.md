# 🔧 Environment Variables Setup Guide

## 📋 Quick Setup Checklist

- [ ] **Database** (PostgreSQL)
- [ ] **Redis** (Caching)
- [ ] **Authentication** (Clerk/Auth0)
- [ ] **File Storage** (Cloudflare R2/AWS S3)
- [ ] **Payments** (Razorpay)
- [ ] **Video Streaming** (Mux)
- [ ] **Notifications** (WhatsApp, SMS, Email)
- [ ] **Live Classes** (Zoom/Jitsi)
- [ ] **Analytics** (Google Analytics)
- [ ] **Security** (JWT, Encryption)

---

## 🗄️ 1. DATABASE SETUP

### Option A: Local PostgreSQL (Recommended for Development)

```bash
# Install PostgreSQL (macOS)
brew install postgresql@14
brew services start postgresql@14

# Create database
createdb iminds

# Your DATABASE_URL will be:
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/iminds?schema=public"
```

### Option B: Cloud Database (Production)

#### **Neon (Recommended - Free Tier)**
1. Go to [neon.tech](https://neon.tech)
2. Sign up with GitHub
3. Create new project: "iminds"
4. Copy the connection string
5. Your DATABASE_URL will be: `postgresql://username:password@ep-xxx.us-east-1.aws.neon.tech/iminds?sslmode=require`

#### **Supabase (Alternative)**
1. Go to [supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings > Database
4. Copy the connection string

---

## 🔴 2. REDIS SETUP

### Option A: Local Redis (Development)

```bash
# Install Redis (macOS)
brew install redis
brew services start redis

# Your REDIS_URL will be:
REDIS_URL="redis://localhost:6379"
```

### Option B: Cloud Redis (Production)

#### **Upstash (Recommended - Free Tier)**
1. Go to [upstash.com](https://upstash.com)
2. Sign up with GitHub
3. Create new database: "iminds"
4. Copy the connection string
5. Your REDIS_URL will be: `redis://default:password@xxx.upstash.io:6379`

---

## 🔐 3. AUTHENTICATION SETUP

### Option A: Clerk (Recommended)

1. Go to [clerk.com](https://clerk.com)
2. Sign up for free account
3. Create new application: "Iminds"
4. Go to API Keys
5. Copy the keys:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY="pk_test_..."
CLERK_SECRET_KEY="sk_test_..."
NEXT_PUBLIC_CLERK_SIGN_IN_URL="/auth/sign-in"
NEXT_PUBLIC_CLERK_SIGN_UP_URL="/auth/sign-up"
```

### Option B: Auth0 (Alternative)

1. Go to [auth0.com](https://auth0.com)
2. Create free account
3. Create new application: "Iminds"
4. Go to Applications > Settings
5. Copy the values:

```env
AUTH0_SECRET="your-auth0-secret"
AUTH0_BASE_URL="http://localhost:3000"
AUTH0_ISSUER_BASE_URL="https://your-domain.auth0.com"
AUTH0_CLIENT_ID="your-auth0-client-id"
AUTH0_CLIENT_SECRET="your-auth0-client-secret"
```

---

## 📁 4. FILE STORAGE SETUP

### Option A: Cloudflare R2 (Recommended - Cheaper)

1. Go to [dash.cloudflare.com](https://dash.cloudflare.com)
2. Sign up/login
3. Go to R2 Object Storage
4. Create new bucket: "iminds-storage"
5. Go to Manage R2 API tokens
6. Create new token with R2 permissions
7. Copy the values:

```env
CLOUDFLARE_R2_ACCESS_KEY_ID="your-r2-access-key"
CLOUDFLARE_R2_SECRET_ACCESS_KEY="your-r2-secret-key"
CLOUDFLARE_R2_BUCKET="iminds-storage"
CLOUDFLARE_R2_ENDPOINT="https://your-account-id.r2.cloudflarestorage.com"
CLOUDFLARE_R2_PUBLIC_URL="https://your-bucket.your-domain.com"
```

### Option B: AWS S3 (Alternative)

1. Go to [aws.amazon.com](https://aws.amazon.com)
2. Create AWS account
3. Go to S3 service
4. Create bucket: "iminds-storage"
5. Go to IAM > Users > Create user
6. Attach S3 policies
7. Create access keys

```env
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="us-east-1"
AWS_S3_BUCKET="iminds-storage"
```

---

## 💳 5. PAYMENT GATEWAY SETUP

### Razorpay (Primary - Indian Focus)

1. Go to [razorpay.com](https://razorpay.com)
2. Sign up for business account
3. Complete KYC verification
4. Go to Settings > API Keys
5. Generate test keys first:

```env
RAZORPAY_KEY_ID="rzp_test_..."
RAZORPAY_KEY_SECRET="your-razorpay-key-secret"
RAZORPAY_WEBHOOK_SECRET="your-razorpay-webhook-secret"
```

### Cashfree (Backup)

1. Go to [cashfree.com](https://cashfree.com)
2. Sign up for developer account
3. Go to API Keys
4. Generate keys:

```env
CASHFREE_APP_ID="your-cashfree-app-id"
CASHFREE_SECRET_KEY="your-cashfree-secret-key"
CASHFREE_WEBHOOK_SECRET="your-cashfree-webhook-secret"
```

---

## 🎥 6. VIDEO STREAMING SETUP

### Mux (Recommended)

1. Go to [mux.com](https://mux.com)
2. Sign up for free account
3. Go to Settings > API Access Tokens
4. Create new token
5. Copy the values:

```env
MUX_TOKEN_ID="your-mux-token-id"
MUX_TOKEN_SECRET="your-mux-token-secret"
MUX_WEBHOOK_SECRET="your-mux-webhook-secret"
MUX_SIGNING_KEY="your-mux-signing-key"
```

### Vimeo OTT (Alternative)

1. Go to [vimeo.com](https://vimeo.com)
2. Sign up for Vimeo OTT plan
3. Go to API settings
4. Generate access token

```env
VIMEO_CLIENT_ID="your-vimeo-client-id"
VIMEO_CLIENT_SECRET="your-vimeo-client-secret"
VIMEO_ACCESS_TOKEN="your-vimeo-access-token"
```

---

## 📱 7. NOTIFICATIONS SETUP

### WhatsApp Business API

1. Go to [developers.facebook.com](https://developers.facebook.com)
2. Create new app
3. Add WhatsApp Business API
4. Complete verification process
5. Get credentials:

```env
WHATSAPP_API_KEY="your-whatsapp-api-key"
WHATSAPP_PHONE_NUMBER_ID="your-whatsapp-phone-number-id"
WHATSAPP_ACCESS_TOKEN="your-whatsapp-access-token"
WHATSAPP_VERIFY_TOKEN="your-whatsapp-verify-token"
```

### SMS (MSG91)

1. Go to [msg91.com](https://msg91.com)
2. Sign up for account
3. Go to API section
4. Get auth key:

```env
MSG91_AUTH_KEY="your-msg91-auth-key"
MSG91_SENDER_ID="IMINDS"
```

### Email (Postmark)

1. Go to [postmarkapp.com](https://postmarkapp.com)
2. Sign up for account
3. Go to API Tokens
4. Create new token:

```env
POSTMARK_API_TOKEN="your-postmark-api-token"
POSTMARK_FROM_EMAIL="noreply@iminds.com"
POSTMARK_FROM_NAME="Iminds Education"
```

---

## 🎓 8. LIVE CLASSES SETUP

### Zoom Integration

1. Go to [marketplace.zoom.us](https://marketplace.zoom.us)
2. Create new app
3. Get API credentials:

```env
ZOOM_API_KEY="your-zoom-api-key"
ZOOM_API_SECRET="your-zoom-api-secret"
ZOOM_WEBHOOK_SECRET="your-zoom-webhook-secret"
```

### Jitsi Integration

1. Go to [jitsi.org](https://jitsi.org)
2. Set up Jitsi Meet server
3. Get credentials:

```env
JITSI_APP_ID="your-jitsi-app-id"
JITSI_PRIVATE_KEY="your-jitsi-private-key"
```

---

## 📊 9. ANALYTICS SETUP

### Google Analytics

1. Go to [analytics.google.com](https://analytics.google.com)
2. Create new property
3. Get tracking ID:

```env
GOOGLE_ANALYTICS_ID="GA-XXXXXXXXX"
```

### Facebook Pixel

1. Go to [business.facebook.com](https://business.facebook.com)
2. Create new pixel
3. Get pixel ID:

```env
FACEBOOK_PIXEL_ID="your-facebook-pixel-id"
```

### Hotjar

1. Go to [hotjar.com](https://hotjar.com)
2. Sign up for account
3. Get site ID:

```env
HOTJAR_ID="your-hotjar-id"
```

---

## 🔒 10. SECURITY SETUP

### JWT Secrets (Generate Your Own)

```bash
# Generate secure JWT secrets
openssl rand -base64 32
openssl rand -base64 32
```

```env
JWT_SECRET="your-generated-jwt-secret"
JWT_REFRESH_SECRET="your-generated-refresh-secret"
```

### Encryption Key

```bash
# Generate 32-character encryption key
openssl rand -base64 24
```

```env
ENCRYPTION_KEY="your-32-char-encryption-key"
```

---

## 🏢 11. COMPANY INFORMATION

Fill in your company details:

```env
GST_NUMBER="22AAAAA0000A1Z5"  # Your actual GST number
COMPANY_NAME="Iminds Education Pvt Ltd"
COMPANY_ADDRESS="123 Education Street, Learning City, LC 123456"
COMPANY_PHONE="+91-9876543210"
COMPANY_EMAIL="info@iminds.com"
COMPANY_WEBSITE="https://iminds.com"
```

---

## 🚀 12. QUICK START COMMANDS

### 1. Copy environment file
```bash
cp env.example .env
```

### 2. Start local services
```bash
# Start PostgreSQL and Redis with Docker
docker-compose up -d postgres redis
```

### 3. Install dependencies
```bash
# Install all packages
npm install

# Install backend dependencies
cd services/api && npm install
```

### 4. Run database migrations
```bash
cd packages/database
npx prisma generate
npx prisma db push
```

### 5. Start development servers
```bash
# Terminal 1: Frontend
cd apps/web && npm run dev

# Terminal 2: Backend
cd services/api && npm run start:dev
```

---

## ✅ VERIFICATION CHECKLIST

- [ ] Database connection working
- [ ] Redis connection working
- [ ] Authentication service configured
- [ ] File storage working
- [ ] Payment gateway test successful
- [ ] Video streaming test successful
- [ ] Notifications working
- [ ] All environment variables set

---

## 🆘 TROUBLESHOOTING

### Common Issues:

1. **Database Connection Failed**
   - Check if PostgreSQL is running
   - Verify DATABASE_URL format
   - Ensure database exists

2. **Redis Connection Failed**
   - Check if Redis is running
   - Verify REDIS_URL format

3. **Authentication Issues**
   - Verify API keys are correct
   - Check if service is properly configured

4. **File Upload Issues**
   - Verify storage credentials
   - Check bucket permissions

5. **Payment Issues**
   - Use test keys first
   - Verify webhook configuration

---

## 📞 SUPPORT

If you need help with any specific service setup, let me know which one and I'll provide detailed step-by-step instructions!
