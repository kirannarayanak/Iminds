import { PrismaClient, UserRole, CourseLevel, CourseLanguage, CourseStatus } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create admin user
  const adminPassword = await hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@iminds.com' },
    update: {},
    create: {
      email: 'admin@iminds.com',
      phone: '+919876543210',
      name: 'Admin User',
      role: UserRole.admin,
      status: 'active',
    },
  });

  // Create teacher user
  const teacherPassword = await hash('teacher123', 12);
  const teacher = await prisma.user.upsert({
    where: { email: 'teacher@iminds.com' },
    update: {},
    create: {
      email: 'teacher@iminds.com',
      phone: '+919876543211',
      name: 'John Doe',
      role: UserRole.teacher,
      status: 'active',
    },
  });

  // Create teacher profile
  await prisma.teacherProfile.upsert({
    where: { userId: teacher.id },
    update: {},
    create: {
      userId: teacher.id,
      bio: 'Experienced mathematics teacher with 10+ years of experience',
      qualifications: ['M.Sc Mathematics', 'B.Ed'],
      experience: 10,
      subjects: ['Mathematics', 'Physics'],
      payoutInfo: {
        bankAccount: '1234567890',
        ifscCode: 'SBIN0001234',
        upiId: 'teacher@paytm',
      },
    },
  });

  // Create student user
  const studentPassword = await hash('student123', 12);
  const student = await prisma.user.upsert({
    where: { email: 'student@iminds.com' },
    update: {},
    create: {
      email: 'student@iminds.com',
      phone: '+919876543212',
      name: 'Jane Smith',
      role: UserRole.student,
      status: 'active',
    },
  });

  // Create sample course
  const course = await prisma.course.upsert({
    where: { slug: 'mathematics-grade-10' },
    update: {},
    create: {
      title: 'Mathematics Grade 10',
      slug: 'mathematics-grade-10',
      description: 'Comprehensive mathematics course for grade 10 students covering all major topics',
      shortDescription: 'Complete Grade 10 Mathematics course',
      level: CourseLevel.intermediate,
      language: CourseLanguage.english,
      price: 5000,
      gstSlab: '18',
      status: CourseStatus.published,
      instructorId: teacher.id,
      duration: 1200, // 20 hours
      prerequisites: [],
      tags: ['mathematics', 'grade-10', 'cbse'],
    },
  });

  // Create course sections
  const section1 = await prisma.courseSection.create({
    data: {
      courseId: course.id,
      title: 'Algebra',
      description: 'Introduction to algebraic concepts',
      order: 1,
      isPublished: true,
    },
  });

  const section2 = await prisma.courseSection.create({
    data: {
      courseId: course.id,
      title: 'Geometry',
      description: 'Basic geometric principles',
      order: 2,
      isPublished: true,
    },
  });

  // Create sample lessons
  await prisma.lesson.createMany({
    data: [
      {
        sectionId: section1.id,
        title: 'Introduction to Variables',
        description: 'Understanding variables and expressions',
        type: 'video',
        content: {
          url: 'https://example.com/video1.mp4',
          duration: 1800, // 30 minutes
        },
        order: 1,
        isPublished: true,
        isFree: true,
        prerequisites: [],
      },
      {
        sectionId: section1.id,
        title: 'Linear Equations',
        description: 'Solving linear equations with one variable',
        type: 'video',
        content: {
          url: 'https://example.com/video2.mp4',
          duration: 2400, // 40 minutes
        },
        order: 2,
        isPublished: true,
        isFree: false,
        prerequisites: [],
      },
      {
        sectionId: section2.id,
        title: 'Basic Shapes',
        description: 'Introduction to geometric shapes',
        type: 'pdf',
        content: {
          url: 'https://example.com/shapes.pdf',
        },
        order: 1,
        isPublished: true,
        isFree: true,
        prerequisites: [],
      },
    ],
  });

  // Create fee plan
  const feePlan = await prisma.feePlan.create({
    data: {
      courseId: course.id,
      name: 'Standard Plan',
      type: 'one_time',
      amount: 5000,
      gstAmount: 900,
      totalAmount: 5900,
      validFrom: new Date(),
      validTo: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
      isActive: true,
    },
  });

  // Create sample batch
  const batch = await prisma.batch.create({
    data: {
      courseId: course.id,
      name: 'Batch A - 2024',
      description: 'Morning batch for 2024',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-12-31'),
      capacity: 30,
      enrolledCount: 0,
      status: 'upcoming',
      instructorId: teacher.id,
      assistantIds: [],
      isPublished: true,
    },
  });

  // Create sample timetable
  await prisma.timetable.create({
    data: {
      batchId: batch.id,
      title: 'Mathematics Class',
      description: 'Regular mathematics class',
      startTime: new Date('2024-01-01T10:00:00Z'),
      endTime: new Date('2024-01-01T11:00:00Z'),
      mode: 'online',
      meetingLink: 'https://zoom.us/j/123456789',
      meetingId: '123456789',
      isRecurring: true,
      recurrencePattern: {
        frequency: 'weekly',
        interval: 1,
        daysOfWeek: [1, 3, 5], // Monday, Wednesday, Friday
        endDate: new Date('2024-12-31'),
      },
    },
  });

  // Create sample quiz
  const quiz = await prisma.quiz.create({
    data: {
      courseId: course.id,
      title: 'Algebra Basics Quiz',
      description: 'Test your understanding of basic algebra',
      duration: 30,
      totalMarks: 20,
      negativeMarking: true,
      negativeMarkingPercentage: 25,
      passingMarks: 12,
      maxAttempts: 3,
      status: 'published',
      isRandomized: false,
      showCorrectAnswers: true,
      showResultsImmediately: true,
      startDate: new Date(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    },
  });

  // Create sample questions
  await prisma.question.createMany({
    data: [
      {
        quizId: quiz.id,
        type: 'mcq',
        question: 'What is the value of x in the equation 2x + 5 = 11?',
        options: ['2', '3', '4', '5'],
        correctAnswer: '3',
        explanation: 'Solving: 2x + 5 = 11, 2x = 6, x = 3',
        marks: 2,
        order: 1,
      },
      {
        quizId: quiz.id,
        type: 'mcq',
        question: 'Which of the following is a linear equation?',
        options: ['x² + 1 = 0', '2x + 3 = 7', 'x³ - 2x = 0', '1/x = 2'],
        correctAnswer: '2x + 3 = 7',
        explanation: 'A linear equation has the highest power of variable as 1',
        marks: 2,
        order: 2,
      },
      {
        quizId: quiz.id,
        type: 'numerical',
        question: 'Solve: 3x - 7 = 14',
        correctAnswer: 7,
        explanation: '3x - 7 = 14, 3x = 21, x = 7',
        marks: 3,
        order: 3,
      },
    ],
  });

  // Create sample assignment
  await prisma.assignment.create({
    data: {
      courseId: course.id,
      title: 'Linear Equations Practice',
      description: 'Solve the following linear equations and show your work',
      instructions: 'Solve each equation step by step. Show all work clearly.',
      maxMarks: 25,
      dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
      allowLateSubmission: true,
      latePenaltyPercentage: 10,
      maxFileSize: 10, // 10MB
      allowedFileTypes: ['pdf', 'doc', 'docx'],
      rubric: {
        'Correct Solution': 10,
        'Step-by-step Work': 10,
        'Neatness': 5,
      },
      isPublished: true,
    },
  });

  // Create notification templates
  await prisma.notificationTemplate.createMany({
    data: [
      {
        type: 'payment_due',
        channel: 'email',
        name: 'Payment Due Email',
        subject: 'Payment Due - {{courseName}}',
        body: 'Dear {{studentName}}, your payment of ₹{{amount}} for {{courseName}} is due on {{dueDate}}. Please make the payment to continue your course.',
        variables: ['studentName', 'courseName', 'amount', 'dueDate'],
      },
      {
        type: 'class_reminder',
        channel: 'whatsapp',
        name: 'Class Reminder WhatsApp',
        subject: 'Class Reminder',
        body: 'Hi {{studentName}}! Your {{courseName}} class starts in 30 minutes. Join here: {{meetingLink}}',
        variables: ['studentName', 'courseName', 'meetingLink'],
      },
      {
        type: 'enrollment_confirmed',
        channel: 'sms',
        name: 'Enrollment Confirmation SMS',
        subject: 'Enrollment Confirmed',
        body: 'Welcome to Iminds! Your enrollment in {{courseName}} is confirmed. Course starts on {{startDate}}.',
        variables: ['courseName', 'startDate'],
      },
    ],
  });

  console.log('✅ Database seeding completed!');
  console.log('👤 Admin user:', admin.email);
  console.log('👨‍🏫 Teacher user:', teacher.email);
  console.log('👨‍🎓 Student user:', student.email);
  console.log('📚 Course created:', course.title);
  console.log('💰 Fee plan created:', feePlan.name);
  console.log('👥 Batch created:', batch.name);
  console.log('📝 Quiz created:', quiz.title);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
