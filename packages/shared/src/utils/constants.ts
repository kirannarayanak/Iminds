// Application constants
export const APP_NAME = 'Iminds';
export const APP_VERSION = '1.0.0';

// API Constants
export const API_VERSION = 'v1';
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const MAX_PAGE_SIZE = 100;

// File upload limits
export const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const ALLOWED_DOCUMENT_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

// Video streaming
export const VIDEO_QUALITIES = ['240p', '360p', '480p', '720p', '1080p'] as const;
export const DEFAULT_VIDEO_QUALITY = '720p';

// Payment gateways
export const PAYMENT_GATEWAYS = {
  RAZORPAY: 'razorpay',
  CASHFREE: 'cashfree',
} as const;

// UPI
export const UPI_APPS = [
  'phonepe',
  'gpay',
  'paytm',
  'bhim',
  'amazonpay',
] as const;

// GST Slabs (India)
export const GST_SLABS = {
  '0': 0,
  '5': 5,
  '12': 12,
  '18': 18,
  '28': 28,
} as const;

// Time zones
export const INDIAN_TIMEZONE = 'Asia/Kolkata';

// Date formats
export const DATE_FORMATS = {
  DISPLAY: 'DD MMM YYYY',
  DISPLAY_WITH_TIME: 'DD MMM YYYY, hh:mm A',
  API: 'YYYY-MM-DD',
  API_WITH_TIME: 'YYYY-MM-DDTHH:mm:ss.SSSZ',
} as const;

// Notification channels
export const NOTIFICATION_CHANNELS = {
  EMAIL: 'email',
  SMS: 'sms',
  WHATSAPP: 'whatsapp',
  PUSH: 'push',
  IN_APP: 'in_app',
} as const;

// User roles
export const USER_ROLES = {
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
  ACCOUNTANT: 'accountant',
  COUNSELLOR: 'counsellor',
  PARENT: 'parent',
} as const;

// Course levels
export const COURSE_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
} as const;

// Course languages
export const COURSE_LANGUAGES = {
  ENGLISH: 'english',
  HINDI: 'hindi',
  KANNADA: 'kannada',
} as const;

// Quiz question types
export const QUESTION_TYPES = {
  MCQ: 'mcq',
  MSQ: 'msq',
  NUMERICAL: 'numerical',
  SHORT_ANSWER: 'short_answer',
  LONG_ANSWER: 'long_answer',
} as const;

// Batch statuses
export const BATCH_STATUSES = {
  UPCOMING: 'upcoming',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
} as const;

// Attendance statuses
export const ATTENDANCE_STATUSES = {
  PRESENT: 'present',
  ABSENT: 'absent',
  LATE: 'late',
  EXCUSED: 'excused',
} as const;

// Class modes
export const CLASS_MODES = {
  ONLINE: 'online',
  OFFLINE: 'offline',
  HYBRID: 'hybrid',
} as const;

// Error codes
export const ERROR_CODES = {
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  CONFLICT: 'CONFLICT',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
  PAYMENT_FAILED: 'PAYMENT_FAILED',
  FILE_UPLOAD_ERROR: 'FILE_UPLOAD_ERROR',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
} as const;

// Success messages
export const SUCCESS_MESSAGES = {
  USER_CREATED: 'User created successfully',
  USER_UPDATED: 'User updated successfully',
  USER_DELETED: 'User deleted successfully',
  COURSE_CREATED: 'Course created successfully',
  COURSE_UPDATED: 'Course updated successfully',
  PAYMENT_SUCCESSFUL: 'Payment completed successfully',
  ENROLLMENT_SUCCESSFUL: 'Enrollment completed successfully',
  QUIZ_SUBMITTED: 'Quiz submitted successfully',
  ASSIGNMENT_SUBMITTED: 'Assignment submitted successfully',
} as const;

// Cache keys
export const CACHE_KEYS = {
  USER: (id: string) => `user:${id}`,
  COURSE: (id: string) => `course:${id}`,
  BATCH: (id: string) => `batch:${id}`,
  QUIZ: (id: string) => `quiz:${id}`,
  ASSIGNMENT: (id: string) => `assignment:${id}`,
} as const;

// Rate limiting
export const RATE_LIMITS = {
  LOGIN_ATTEMPTS: 5, // per 15 minutes
  OTP_REQUESTS: 3, // per 15 minutes
  API_REQUESTS: 100, // per minute
  FILE_UPLOADS: 10, // per hour
} as const;
