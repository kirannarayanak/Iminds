'use client';

import { useState } from 'react';
import { RazorpayButton } from '@/components/payments/razorpay-button';
import { Button } from '@iminds/ui';

export default function TestPaymentPage() {
  const [paymentStatus, setPaymentStatus] = useState<string>('');

  const handlePaymentSuccess = (paymentId: string) => {
    setPaymentStatus(`✅ Payment successful! Payment ID: ${paymentId}`);
  };

  const handlePaymentError = (error: string) => {
    setPaymentStatus(`❌ Payment failed: ${error}`);
  };

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">
          Test Razorpay Payment
        </h1>

        <div className="space-y-6">
          <div className="rounded-lg border bg-card p-6">
            <h2 className="text-xl font-semibold text-card-foreground mb-4">
              Course: Mathematics Grade 10
            </h2>
            <p className="text-muted-foreground mb-4">
              Complete mathematics course for grade 10 students
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-foreground">₹5,000</p>
                <p className="text-sm text-muted-foreground">+ ₹900 GST</p>
                <p className="text-lg font-semibold text-foreground">Total: ₹5,900</p>
              </div>
              <RazorpayButton
                amount={5900}
                description="Mathematics Grade 10 Course"
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
                className="bg-primary hover:bg-primary/90"
              >
                Pay Now
              </RazorpayButton>
            </div>
          </div>

          <div className="rounded-lg border bg-card p-6">
            <h2 className="text-xl font-semibold text-card-foreground mb-4">
              Course: Physics Grade 12
            </h2>
            <p className="text-muted-foreground mb-4">
              Advanced physics course for grade 12 students
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-foreground">₹7,500</p>
                <p className="text-sm text-muted-foreground">+ ₹1,350 GST</p>
                <p className="text-lg font-semibold text-foreground">Total: ₹8,850</p>
              </div>
              <RazorpayButton
                amount={8850}
                description="Physics Grade 12 Course"
                onSuccess={handlePaymentSuccess}
                onError={handlePaymentError}
                className="bg-primary hover:bg-primary/90"
              >
                Pay Now
              </RazorpayButton>
            </div>
          </div>

          {paymentStatus && (
            <div className="rounded-lg border bg-card p-6">
              <h3 className="text-lg font-semibold text-card-foreground mb-2">
                Payment Status
              </h3>
              <p className="text-sm">{paymentStatus}</p>
            </div>
          )}

          <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-6">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">
              ⚠️ Setup Required
            </h3>
            <p className="text-sm text-yellow-700 mb-4">
              To test payments, you need to add your Razorpay API keys to the environment variables:
            </p>
            <div className="bg-gray-100 p-4 rounded text-sm font-mono">
              <p>NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_id</p>
              <p>RAZORPAY_KEY_ID=your_key_id</p>
              <p>RAZORPAY_KEY_SECRET=your_key_secret</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
