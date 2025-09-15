import { z } from 'zod';

export const QuestionType = z.enum(['mcq', 'msq', 'numerical', 'short_answer', 'long_answer']);
export type QuestionType = z.infer<typeof QuestionType>;

export const QuizStatus = z.enum(['draft', 'published', 'archived']);
export type QuizStatus = z.infer<typeof QuizStatus>;

export const SubmissionStatus = z.enum(['draft', 'submitted', 'graded', 'returned']);
export type SubmissionStatus = z.infer<typeof SubmissionStatus>;

// Quizzes
export const QuizSchema = z.object({
  id: z.string().uuid(),
  courseId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  duration: z.number().min(0).optional(), // in minutes
  totalMarks: z.number().min(0),
  negativeMarking: z.boolean().default(false),
  negativeMarkingPercentage: z.number().min(0).max(100).default(25),
  passingMarks: z.number().min(0).optional(),
  maxAttempts: z.number().min(1).default(1),
  status: QuizStatus,
  isRandomized: z.boolean().default(false),
  showCorrectAnswers: z.boolean().default(true),
  showResultsImmediately: z.boolean().default(true),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Quiz = z.infer<typeof QuizSchema>;

// Questions
export const QuestionSchema = z.object({
  id: z.string().uuid(),
  quizId: z.string().uuid(),
  type: QuestionType,
  question: z.string().min(1),
  options: z.array(z.string()).optional(),
  correctAnswer: z.union([
    z.string(),
    z.array(z.string()),
    z.number(),
  ]).optional(),
  explanation: z.string().optional(),
  marks: z.number().min(0).default(1),
  negativeMarks: z.number().min(0).default(0),
  order: z.number().min(0),
  isRequired: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Question = z.infer<typeof QuestionSchema>;

// Quiz Attempts
export const QuizAttemptSchema = z.object({
  id: z.string().uuid(),
  quizId: z.string().uuid(),
  studentId: z.string().uuid(),
  status: SubmissionStatus,
  score: z.number().min(0).optional(),
  totalMarks: z.number().min(0),
  percentage: z.number().min(0).max(100).optional(),
  timeSpent: z.number().min(0).optional(), // in seconds
  startedAt: z.date(),
  submittedAt: z.date().optional(),
  gradedAt: z.date().optional(),
  gradedBy: z.string().uuid().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type QuizAttempt = z.infer<typeof QuizAttemptSchema>;

// Quiz Answers
export const QuizAnswerSchema = z.object({
  id: z.string().uuid(),
  attemptId: z.string().uuid(),
  questionId: z.string().uuid(),
  answer: z.union([
    z.string(),
    z.array(z.string()),
    z.number(),
  ]).optional(),
  isCorrect: z.boolean().optional(),
  marksObtained: z.number().min(0).optional(),
  feedback: z.string().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type QuizAnswer = z.infer<typeof QuizAnswerSchema>;

// Assignments
export const AssignmentSchema = z.object({
  id: z.string().uuid(),
  courseId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  instructions: z.string().max(2000).optional(),
  maxMarks: z.number().min(0),
  dueDate: z.date(),
  allowLateSubmission: z.boolean().default(false),
  latePenaltyPercentage: z.number().min(0).max(100).default(0),
  maxFileSize: z.number().min(0).optional(), // in MB
  allowedFileTypes: z.array(z.string()).optional(),
  rubric: z.record(z.any()).optional(),
  isPublished: z.boolean().default(false),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Assignment = z.infer<typeof AssignmentSchema>;

// Assignment Submissions
export const AssignmentSubmissionSchema = z.object({
  id: z.string().uuid(),
  assignmentId: z.string().uuid(),
  studentId: z.string().uuid(),
  status: SubmissionStatus,
  content: z.string().optional(),
  attachments: z.array(z.object({
    fileName: z.string(),
    fileUrl: z.string().url(),
    fileSize: z.number().min(0),
    mimeType: z.string(),
  })).optional(),
  score: z.number().min(0).optional(),
  feedback: z.string().optional(),
  gradedBy: z.string().uuid().optional(),
  submittedAt: z.date().optional(),
  gradedAt: z.date().optional(),
  isLate: z.boolean().default(false),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type AssignmentSubmission = z.infer<typeof AssignmentSubmissionSchema>;
