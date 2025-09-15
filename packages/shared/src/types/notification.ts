import { z } from 'zod';

export const NotificationChannel = z.enum(['email', 'sms', 'whatsapp', 'push', 'in_app']);
export type NotificationChannel = z.infer<typeof NotificationChannel>;

export const NotificationStatus = z.enum(['pending', 'sent', 'delivered', 'failed', 'bounced']);
export type NotificationStatus = z.infer<typeof NotificationStatus>;

export const NotificationType = z.enum([
  'payment_due',
  'payment_receipt',
  'class_reminder',
  'quiz_deadline',
  'assignment_deadline',
  'result_published',
  'enrollment_confirmed',
  'certificate_issued',
  'refund_processed',
  'general_announcement',
]);
export type NotificationType = z.infer<typeof NotificationType>;

// Notifications
export const NotificationSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  type: NotificationType,
  channel: NotificationChannel,
  title: z.string().min(1).max(200),
  message: z.string().min(1).max(1000),
  status: NotificationStatus,
  templateId: z.string().optional(),
  payload: z.record(z.any()).optional(),
  sentAt: z.date().optional(),
  deliveredAt: z.date().optional(),
  readAt: z.date().optional(),
  errorMessage: z.string().optional(),
  retryCount: z.number().min(0).default(0),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Notification = z.infer<typeof NotificationSchema>;

// Notification Templates
export const NotificationTemplateSchema = z.object({
  id: z.string().uuid(),
  type: NotificationType,
  channel: NotificationChannel,
  name: z.string().min(1).max(100),
  subject: z.string().min(1).max(200),
  body: z.string().min(1).max(2000),
  variables: z.array(z.string()).optional(),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type NotificationTemplate = z.infer<typeof NotificationTemplateSchema>;

// User Notification Preferences
export const NotificationPreferenceSchema = z.object({
  id: z.string().uuid(),
  userId: z.string().uuid(),
  channel: NotificationChannel,
  type: NotificationType,
  isEnabled: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type NotificationPreference = z.infer<typeof NotificationPreferenceSchema>;

// WhatsApp specific
export const WhatsAppMessageSchema = z.object({
  to: z.string().min(10).max(15),
  templateName: z.string(),
  languageCode: z.string().default('en'),
  parameters: z.array(z.string()).optional(),
  media: z.object({
    type: z.enum(['image', 'document', 'video']),
    url: z.string().url(),
    filename: z.string().optional(),
  }).optional(),
});

export type WhatsAppMessage = z.infer<typeof WhatsAppMessageSchema>;

// SMS specific
export const SMSMessageSchema = z.object({
  to: z.string().min(10).max(15),
  message: z.string().min(1).max(1600),
  senderId: z.string().optional(),
  templateId: z.string().optional(),
});

export type SMSMessage = z.infer<typeof SMSMessageSchema>;

// Email specific
export const EmailMessageSchema = z.object({
  to: z.string().email(),
  cc: z.array(z.string().email()).optional(),
  bcc: z.array(z.string().email()).optional(),
  subject: z.string().min(1).max(200),
  htmlBody: z.string().optional(),
  textBody: z.string().optional(),
  attachments: z.array(z.object({
    filename: z.string(),
    content: z.string(),
    contentType: z.string(),
  })).optional(),
});

export type EmailMessage = z.infer<typeof EmailMessageSchema>;
