#!/bin/bash

# 🚀 Iminds Environment Setup Script
# This script helps you set up the development environment quickly

echo "🚀 Setting up Iminds Development Environment..."
echo "================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

# Check if .env exists
if [ ! -f ".env" ]; then
    print_info "Creating .env file from template..."
    cp env.example .env
    print_status ".env file created"
else
    print_warning ".env file already exists"
fi

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    print_info "Visit: https://docs.docker.com/get-docker/"
    exit 1
fi

# Check if Docker Compose is available
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    print_error "Docker Compose is not available. Please install Docker Compose."
    exit 1
fi

# Start local services
print_info "Starting local services (PostgreSQL + Redis)..."
docker-compose up -d postgres redis

# Wait for services to be ready
print_info "Waiting for services to be ready..."
sleep 10

# Check if services are running
if docker-compose ps | grep -q "Up"; then
    print_status "Local services started successfully"
else
    print_error "Failed to start local services"
    exit 1
fi

# Install dependencies
print_info "Installing dependencies..."

# Root dependencies
print_info "Installing root dependencies..."
npm install

# Backend dependencies
print_info "Installing backend dependencies..."
cd services/api && npm install
cd ../..

# Database setup
print_info "Setting up database..."
cd packages/database
npx prisma generate
npx prisma db push
cd ../..

print_status "Database setup completed"

# Generate JWT secrets
print_info "Generating JWT secrets..."
JWT_SECRET=$(openssl rand -base64 32)
JWT_REFRESH_SECRET=$(openssl rand -base64 32)
ENCRYPTION_KEY=$(openssl rand -base64 24)

# Update .env with generated secrets
print_info "Updating .env with generated secrets..."
sed -i.bak "s/JWT_SECRET=.*/JWT_SECRET=\"$JWT_SECRET\"/" .env
sed -i.bak "s/JWT_REFRESH_SECRET=.*/JWT_REFRESH_SECRET=\"$JWT_REFRESH_SECRET\"/" .env
sed -i.bak "s/ENCRYPTION_KEY=.*/ENCRYPTION_KEY=\"$ENCRYPTION_KEY\"/" .env

# Clean up backup files
rm .env.bak

print_status "JWT secrets generated and updated"

echo ""
echo "🎉 Setup completed successfully!"
echo "================================================"
echo ""
print_info "Next steps:"
echo "1. 📖 Read ENV_SETUP_GUIDE.md for detailed service setup"
echo "2. 🔧 Configure your .env file with actual service credentials"
echo "3. 🚀 Start development servers:"
echo "   - Frontend: cd apps/web && npm run dev"
echo "   - Backend: cd services/api && npm run start:dev"
echo ""
print_warning "Important: Update .env with real service credentials before production!"
echo ""
print_info "Services currently running:"
echo "- PostgreSQL: localhost:5432"
echo "- Redis: localhost:6379"
echo ""
print_info "Default credentials:"
echo "- Database: postgres/postgres"
echo "- Redis: No auth required"
echo ""
print_status "Happy coding! 🚀"
