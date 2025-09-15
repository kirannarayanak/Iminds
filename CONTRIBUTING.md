# Contributing to Iminds

Thank you for your interest in contributing to Iminds! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- Git

### Development Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/your-username/Iminds.git`
3. Install dependencies: `npm install`
4. Set up environment variables: `cp env.example .env`
5. Start the development servers: `npm run dev`

## 📝 How to Contribute

### Reporting Issues
- Use the issue templates provided
- Include steps to reproduce the issue
- Add relevant logs and error messages
- Specify your environment details

### Suggesting Features
- Check existing issues and discussions first
- Provide a clear description of the feature
- Explain the use case and benefits
- Consider implementation complexity

### Code Contributions

#### 1. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

#### 2. Make Your Changes
- Follow the coding standards
- Write tests for new functionality
- Update documentation as needed
- Ensure all tests pass

#### 3. Commit Your Changes
```bash
git add .
git commit -m "feat: add your feature description"
```

#### 4. Push and Create Pull Request
```bash
git push origin feature/your-feature-name
```

## 🎯 Coding Standards

### TypeScript
- Use strict type checking
- Prefer interfaces over types
- Use meaningful variable names
- Add JSDoc comments for complex functions

### React/Next.js
- Use functional components with hooks
- Follow the component structure guidelines
- Use proper prop types and interfaces
- Implement proper error boundaries

### Backend (NestJS)
- Follow the module structure
- Use proper DTOs for validation
- Implement proper error handling
- Add comprehensive API documentation

### Database
- Use Prisma for all database operations
- Follow the schema design patterns
- Add proper indexes for performance
- Include migration scripts

## 🧪 Testing

### Frontend Testing
```bash
npm run test
```

### Backend Testing
```bash
cd services/api
npm run test
```

### E2E Testing
```bash
npm run test:e2e
```

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for functions
- Include README files for complex modules
- Update API documentation
- Add inline comments for complex logic

### User Documentation
- Update README.md for new features
- Add setup and configuration guides
- Include troubleshooting sections
- Update API documentation

## 🔍 Code Review Process

### Before Submitting
- [ ] Code follows the style guidelines
- [ ] All tests pass
- [ ] Documentation is updated
- [ ] No console.log statements
- [ ] Proper error handling
- [ ] TypeScript types are correct

### Review Checklist
- [ ] Code quality and style
- [ ] Functionality and logic
- [ ] Test coverage
- [ ] Documentation completeness
- [ ] Performance considerations
- [ ] Security implications

## 🐛 Bug Reports

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details
- Relevant logs and screenshots

## 💡 Feature Requests

When suggesting features:
- Check existing issues first
- Provide clear use case
- Consider implementation complexity
- Include mockups or examples if applicable

## 📞 Getting Help

- Join our Discord server
- Check the documentation
- Search existing issues
- Ask questions in discussions

## 🏆 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation
- Community highlights

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Iminds! 🎉
