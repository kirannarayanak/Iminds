import { z } from 'zod';

// Common validation schemas
export const PaginationSchema = z.object({
  page: z.number().min(1).default(1),
  limit: z.number().min(1).max(100).default(10),
  sortBy: z.string().optional(),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
});

export type Pagination = z.infer<typeof PaginationSchema>;

export const SearchSchema = z.object({
  query: z.string().min(1).max(100),
  filters: z.record(z.any()).optional(),
});

export type Search = z.infer<typeof SearchSchema>;

// Phone number validation for Indian numbers
export const IndianPhoneSchema = z.string()
  .regex(/^[6-9]\d{9}$/, 'Invalid Indian phone number')
  .transform(val => `+91${val}`);

// Email validation
export const EmailSchema = z.string().email('Invalid email address');

// Password validation
export const PasswordSchema = z.string()
  .min(8, 'Password must be at least 8 characters')
  .max(128, 'Password must be less than 128 characters')
  .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, 'Password must contain at least one uppercase letter, one lowercase letter, and one number');

// OTP validation
export const OTPSchema = z.string()
  .regex(/^\d{6}$/, 'OTP must be 6 digits');

// UUID validation
export const UUIDSchema = z.string().uuid('Invalid UUID format');

// Date range validation
export const DateRangeSchema = z.object({
  from: z.date(),
  to: z.date(),
}).refine(data => data.from <= data.to, {
  message: "Start date must be before end date",
  path: ["from"],
});

export type DateRange = z.infer<typeof DateRangeSchema>;

// File upload validation
export const FileUploadSchema = z.object({
  filename: z.string().min(1).max(255),
  mimetype: z.string(),
  size: z.number().min(1).max(50 * 1024 * 1024), // 50MB max
  buffer: z.instanceof(Buffer),
});

export type FileUpload = z.infer<typeof FileUploadSchema>;

// Common response schemas
export const SuccessResponseSchema = z.object({
  success: z.boolean().default(true),
  message: z.string().optional(),
  data: z.any().optional(),
});

export type SuccessResponse<T = any> = {
  success: true;
  message?: string;
  data?: T;
};

export const ErrorResponseSchema = z.object({
  success: z.boolean().default(false),
  error: z.string(),
  code: z.string().optional(),
  details: z.any().optional(),
});

export type ErrorResponse = {
  success: false;
  error: string;
  code?: string;
  details?: any;
};

// API Response type
export type ApiResponse<T = any> = SuccessResponse<T> | ErrorResponse;
