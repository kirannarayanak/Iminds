import { z } from 'zod';

export const CourseLevel = z.enum(['beginner', 'intermediate', 'advanced']);
export type CourseLevel = z.infer<typeof CourseLevel>;

export const CourseStatus = z.enum(['draft', 'published', 'archived']);
export type CourseStatus = z.infer<typeof CourseStatus>;

export const CourseLanguage = z.enum(['english', 'hindi', 'kannada']);
export type CourseLanguage = z.infer<typeof CourseLanguage>;

export const GSTSlab = z.enum(['0', '5', '12', '18', '28']);
export type GSTSlab = z.infer<typeof GSTSlab>;

export const CourseSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(200),
  slug: z.string().min(1).max(200),
  description: z.string().max(2000).optional(),
  shortDescription: z.string().max(500).optional(),
  level: CourseLevel,
  language: CourseLanguage,
  price: z.number().min(0),
  gstSlab: GSTSlab,
  status: CourseStatus,
  thumbnail: z.string().url().optional(),
  instructorId: z.string().uuid(),
  duration: z.number().min(0).optional(), // in minutes
  prerequisites: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Course = z.infer<typeof CourseSchema>;

export const CreateCourseSchema = CourseSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateCourse = z.infer<typeof CreateCourseSchema>;

export const UpdateCourseSchema = CreateCourseSchema.partial();
export type UpdateCourse = z.infer<typeof UpdateCourseSchema>;

// Course sections
export const CourseSectionSchema = z.object({
  id: z.string().uuid(),
  courseId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  order: z.number().min(0),
  isPublished: z.boolean().default(false),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CourseSection = z.infer<typeof CourseSectionSchema>;

// Lessons
export const LessonType = z.enum(['video', 'pdf', 'url', 'text', 'quiz', 'assignment']);
export type LessonType = z.infer<typeof LessonType>;

export const LessonSchema = z.object({
  id: z.string().uuid(),
  sectionId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  type: LessonType,
  content: z.object({
    url: z.string().optional(),
    key: z.string().optional(), // For video streaming
    duration: z.number().min(0).optional(), // in seconds
    drmFlags: z.object({
      widevine: z.boolean().default(false),
      fairplay: z.boolean().default(false),
    }).optional(),
  }),
  order: z.number().min(0),
  isPublished: z.boolean().default(false),
  isFree: z.boolean().default(false),
  prerequisites: z.array(z.string().uuid()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Lesson = z.infer<typeof LessonSchema>;

// Enrollments
export const EnrollmentStatus = z.enum(['active', 'completed', 'suspended', 'cancelled']);
export type EnrollmentStatus = z.infer<typeof EnrollmentStatus>;

export const EnrollmentSchema = z.object({
  id: z.string().uuid(),
  studentId: z.string().uuid(),
  courseId: z.string().uuid(),
  batchId: z.string().uuid().optional(),
  status: EnrollmentStatus,
  progress: z.number().min(0).max(100).default(0),
  enrolledAt: z.date(),
  completedAt: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Enrollment = z.infer<typeof EnrollmentSchema>;
