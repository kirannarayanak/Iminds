import { z } from 'zod';

export const UserRole = z.enum(['admin', 'teacher', 'student', 'accountant', 'counsellor', 'parent']);
export type UserRole = z.infer<typeof UserRole>;

export const UserStatus = z.enum(['active', 'inactive', 'suspended', 'pending_verification']);
export type UserStatus = z.infer<typeof UserStatus>;

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  name: z.string().min(1).max(100),
  role: UserRole,
  status: UserStatus,
  parentId: z.string().uuid().optional(),
  avatar: z.string().url().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type User = z.infer<typeof UserSchema>;

export const CreateUserSchema = UserSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateUser = z.infer<typeof CreateUserSchema>;

export const UpdateUserSchema = CreateUserSchema.partial();
export type UpdateUser = z.infer<typeof UpdateUserSchema>;

// Teacher specific fields
export const TeacherProfileSchema = z.object({
  userId: z.string().uuid(),
  bio: z.string().max(500).optional(),
  qualifications: z.array(z.string()).optional(),
  experience: z.number().min(0).optional(),
  subjects: z.array(z.string()).optional(),
  payoutInfo: z.object({
    bankAccount: z.string().optional(),
    ifscCode: z.string().optional(),
    upiId: z.string().optional(),
  }).optional(),
});

export type TeacherProfile = z.infer<typeof TeacherProfileSchema>;

// KYC information
export const KYCSchema = z.object({
  userId: z.string().uuid(),
  panNumber: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/).optional(),
  aadhaarNumber: z.string().regex(/^[0-9]{12}$/).optional(),
  bankDetails: z.object({
    accountNumber: z.string().optional(),
    ifscCode: z.string().optional(),
    bankName: z.string().optional(),
  }).optional(),
  verified: z.boolean().default(false),
  verifiedAt: z.date().optional(),
});

export type KYC = z.infer<typeof KYCSchema>;
