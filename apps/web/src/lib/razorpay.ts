import Razorpay from 'razorpay';

// Server-side Razorpay instance
export const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID!,
  key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

// Client-side Razorpay configuration
export const razorpayConfig = {
  key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID!,
  currency: 'INR',
  name: 'Iminds Education',
  description: 'Course Payment',
  image: '/logo.png', // Add your logo
  theme: {
    color: '#3B82F6', // Primary blue color
  },
  prefill: {
    name: '',
    email: '',
    contact: '',
  },
  notes: {
    address: 'Iminds Education Pvt Ltd',
  },
  modal: {
    ondismiss: () => {
      console.log('Payment modal closed');
    },
  },
};

// Payment verification helper
export async function verifyPayment(
  razorpay_order_id: string,
  razorpay_payment_id: string,
  razorpay_signature: string
): Promise<boolean> {
  const crypto = require('crypto');
  const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!);
  hmac.update(razorpay_order_id + '|' + razorpay_payment_id);
  const generated_signature = hmac.digest('hex');
  
  return generated_signature === razorpay_signature;
}

// Create order helper
export async function createRazorpayOrder(amount: number, currency: string = 'INR') {
  const options = {
    amount: amount * 100, // Razorpay expects amount in paise
    currency,
    receipt: `receipt_${Date.now()}`,
    notes: {
      platform: 'iminds',
      timestamp: new Date().toISOString(),
    },
  };

  try {
    const order = await razorpay.orders.create(options);
    return order;
  } catch (error) {
    console.error('Error creating Razorpay order:', error);
    throw error;
  }
}
