import { z } from 'zod';

export const PaymentMethod = z.enum(['upi', 'card', 'netbanking', 'wallet', 'paylater']);
export type PaymentMethod = z.infer<typeof PaymentMethod>;

export const PaymentGateway = z.enum(['razorpay', 'cashfree']);
export type PaymentGateway = z.infer<typeof PaymentGateway>;

export const PaymentStatus = z.enum(['pending', 'processing', 'success', 'failed', 'cancelled', 'refunded']);
export type PaymentStatus = z.infer<typeof PaymentStatus>;

export const InvoiceStatus = z.enum(['draft', 'sent', 'paid', 'overdue', 'cancelled']);
export type InvoiceStatus = z.infer<typeof InvoiceStatus>;

export const FeePlanType = z.enum(['one_time', 'installments']);
export type FeePlanType = z.infer<typeof FeePlanType>;

// Fee Plans
export const FeePlanSchema = z.object({
  id: z.string().uuid(),
  courseId: z.string().uuid().optional(),
  batchId: z.string().uuid().optional(),
  name: z.string().min(1).max(100),
  type: FeePlanType,
  amount: z.number().min(0),
  gstAmount: z.number().min(0),
  totalAmount: z.number().min(0),
  installments: z.array(z.object({
    amount: z.number().min(0),
    dueDate: z.date(),
    description: z.string().optional(),
  })).optional(),
  validFrom: z.date(),
  validTo: z.date().optional(),
  isActive: z.boolean().default(true),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type FeePlan = z.infer<typeof FeePlanSchema>;

// Invoices
export const InvoiceSchema = z.object({
  id: z.string().uuid(),
  studentId: z.string().uuid(),
  planId: z.string().uuid(),
  invoiceNumber: z.string(),
  amount: z.number().min(0),
  gstAmount: z.number().min(0),
  totalAmount: z.number().min(0),
  status: InvoiceStatus,
  dueDate: z.date(),
  paidAt: z.date().optional(),
  pdfUrl: z.string().url().optional(),
  gstDetails: z.object({
    hsnCode: z.string().optional(),
    sacCode: z.string().optional(),
    gstNumber: z.string().optional(),
    customerGstNumber: z.string().optional(),
  }).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Invoice = z.infer<typeof InvoiceSchema>;

// Payments
export const PaymentSchema = z.object({
  id: z.string().uuid(),
  invoiceId: z.string().uuid(),
  gateway: PaymentGateway,
  method: PaymentMethod,
  transactionId: z.string(),
  amount: z.number().min(0),
  status: PaymentStatus,
  gatewayResponse: z.record(z.any()).optional(),
  refundAmount: z.number().min(0).default(0),
  refundedAt: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Payment = z.infer<typeof PaymentSchema>;

// Discounts
export const DiscountType = z.enum(['flat', 'percentage']);
export type DiscountType = z.infer<typeof DiscountType>;

export const DiscountSchema = z.object({
  id: z.string().uuid(),
  code: z.string().min(1).max(50),
  type: DiscountType,
  value: z.number().min(0),
  maxDiscount: z.number().min(0).optional(),
  minAmount: z.number().min(0).optional(),
  usageLimit: z.number().min(0).optional(),
  usedCount: z.number().min(0).default(0),
  validFrom: z.date(),
  validTo: z.date().optional(),
  isActive: z.boolean().default(true),
  applicableCourses: z.array(z.string().uuid()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Discount = z.infer<typeof DiscountSchema>;

// UPI Payment specific
export const UPIPaymentSchema = z.object({
  upiId: z.string().optional(),
  vpa: z.string().optional(),
  qrCode: z.string().optional(),
  intentUrl: z.string().url().optional(),
});

export type UPIPayment = z.infer<typeof UPIPaymentSchema>;
