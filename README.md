# Iminds - Modern Learning Platform

A comprehensive learning management system designed specifically for Indian tuition institutes, featuring student, teacher, and admin portals with modern technology stack.

## 🚀 Features

### For Students
- **Dashboard**: Track course progress, assignments, and grades
- **Course Catalog**: Browse and enroll in available courses
- **Assignment System**: Submit assignments and track deadlines
- **Quiz System**: Take online quizzes and tests
- **Progress Tracking**: Monitor learning progress and performance

### For Teachers
- **Teacher Dashboard**: Manage classes, students, and course materials
- **Batch Management**: Create and manage student batches
- **Student Management**: Add/remove students, track attendance
- **Attendance System**: Mark and track student attendance
- **Course Materials**: Upload and organize teaching materials
- **Assignment Creation**: Create and grade assignments
- **Progress Monitoring**: Track individual student progress

### For Parents
- **Parent Dashboard**: Monitor child's academic progress
- **Payment Tracking**: View payment history and invoices
- **Communication**: Stay updated with teacher communications
- **Progress Reports**: Access detailed progress reports

### For Administrators
- **Admin Dashboard**: Comprehensive institute management
- **User Management**: Manage students, teachers, and parents
- **Course Management**: Create and manage course offerings
- **Payment Management**: Handle fees and payment processing
- **Analytics**: View detailed reports and analytics
- **Institute Settings**: Configure system settings

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component library
- **Lucide React** - Beautiful icons

### Backend
- **NestJS** - Scalable Node.js framework
- **Prisma** - Modern database ORM
- **PostgreSQL** - Robust relational database
- **Redis** - Caching and session management
- **JWT** - Secure authentication

### Additional Services
- **AWS S3** - File storage and management
- **Mux** - Video streaming platform
- **Razorpay** - Payment processing
- **Docker** - Containerization

## 📁 Project Structure

```
Iminds/
├── apps/
│   └── web/                 # Next.js frontend application
├── services/
│   └── api/                 # NestJS backend API
├── packages/
│   ├── database/            # Prisma schema and migrations
│   ├── shared/              # Shared types and utilities
│   └── ui/                  # Reusable UI components
├── docs/                    # Documentation
└── scripts/                 # Build and deployment scripts
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- Redis 6+
- Docker (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/kirannarayanak/Iminds.git
   cd Iminds
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Set up the database**
   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

### Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **API Documentation**: http://localhost:3001/api/docs

## 📚 Documentation

- [Setup Guide](docs/SETUP.md)
- [Environment Variables](docs/ENV_SETUP_GUIDE.md)
- [Quick Start](docs/QUICK_START.md)
- [API Documentation](docs/API.md)

## 🎯 Key Features

### Role-Based Access Control
- **Students**: Access to courses, assignments, and progress tracking
- **Teachers**: Full classroom management capabilities
- **Parents**: Child progress monitoring and payment tracking
- **Admins**: Complete system administration

### Modern UI/UX
- **Responsive Design**: Works on all devices
- **Dark/Light Mode**: User preference support
- **Accessibility**: WCAG 2.1 compliant
- **Performance**: Optimized for speed

### Indian Education Focus
- **CBSE/ICSE Support**: Curriculum-aligned content
- **Regional Languages**: Multi-language support
- **UPI Payments**: Seamless payment integration
- **GST Compliance**: Automated invoice generation

## 🔧 Development

### Available Scripts
- `npm run dev` - Start development servers
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks
- `npm run test` - Run tests
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with sample data

### Code Quality
- **ESLint**: Code linting and formatting
- **Prettier**: Code formatting
- **Husky**: Git hooks for quality checks
- **TypeScript**: Type safety and better DX

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Kiran Narayana** - Lead Developer
- **Iminds Team** - Development Team

## 📞 Support

For support, email support@iminds.com or join our Slack channel.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- NestJS team for the robust backend framework
- Prisma team for the excellent ORM
- All open source contributors

---

**Built with ❤️ for Indian Education**