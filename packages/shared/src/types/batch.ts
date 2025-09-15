import { z } from 'zod';

export const BatchStatus = z.enum(['upcoming', 'active', 'completed', 'cancelled']);
export type BatchStatus = z.infer<typeof BatchStatus>;

export const AttendanceStatus = z.enum(['present', 'absent', 'late', 'excused']);
export type AttendanceStatus = z.infer<typeof AttendanceStatus>;

export const ClassMode = z.enum(['online', 'offline', 'hybrid']);
export type ClassMode = z.infer<typeof ClassMode>;

// Batches
export const BatchSchema = z.object({
  id: z.string().uuid(),
  courseId: z.string().uuid(),
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  startDate: z.date(),
  endDate: z.date(),
  capacity: z.number().min(1),
  enrolledCount: z.number().min(0).default(0),
  status: BatchStatus,
  instructorId: z.string().uuid(),
  assistantIds: z.array(z.string().uuid()).optional(),
  isPublished: z.boolean().default(false),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Batch = z.infer<typeof BatchSchema>;

// Timetable
export const TimetableSchema = z.object({
  id: z.string().uuid(),
  batchId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(500).optional(),
  startTime: z.date(),
  endTime: z.date(),
  mode: ClassMode,
  meetingLink: z.string().url().optional(),
  meetingId: z.string().optional(),
  meetingPassword: z.string().optional(),
  room: z.string().optional(),
  address: z.string().optional(),
  isRecurring: z.boolean().default(false),
  recurrencePattern: z.object({
    frequency: z.enum(['daily', 'weekly', 'monthly']),
    interval: z.number().min(1),
    daysOfWeek: z.array(z.number().min(0).max(6)).optional(),
    endDate: z.date().optional(),
  }).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Timetable = z.infer<typeof TimetableSchema>;

// Attendance
export const AttendanceSchema = z.object({
  id: z.string().uuid(),
  timetableId: z.string().uuid(),
  studentId: z.string().uuid(),
  status: AttendanceStatus,
  markedAt: z.date(),
  markedBy: z.string().uuid(),
  notes: z.string().max(500).optional(),
  location: z.object({
    latitude: z.number().optional(),
    longitude: z.number().optional(),
    address: z.string().optional(),
  }).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Attendance = z.infer<typeof AttendanceSchema>;

// Live Classes
export const LiveClassSchema = z.object({
  id: z.string().uuid(),
  timetableId: z.string().uuid(),
  title: z.string().min(1).max(200),
  description: z.string().max(1000).optional(),
  startTime: z.date(),
  endTime: z.date(),
  meetingId: z.string(),
  meetingPassword: z.string().optional(),
  meetingUrl: z.string().url(),
  recordingUrl: z.string().url().optional(),
  isRecordingEnabled: z.boolean().default(true),
  isPublished: z.boolean().default(false),
  participants: z.array(z.string().uuid()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type LiveClass = z.infer<typeof LiveClassSchema>;

// Certificates
export const CertificateSchema = z.object({
  id: z.string().uuid(),
  enrollmentId: z.string().uuid(),
  studentId: z.string().uuid(),
  courseId: z.string().uuid(),
  serialNumber: z.string(),
  certificateUrl: z.string().url(),
  qrCodeHash: z.string(),
  issuedAt: z.date(),
  verifiedAt: z.date().optional(),
  isValid: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Certificate = z.infer<typeof CertificateSchema>;
