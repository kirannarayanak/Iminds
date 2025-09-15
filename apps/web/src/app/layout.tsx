import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import { Providers } from '@/components/providers';
import { Toaster } from 'react-hot-toast';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Iminds - Modern Learning Platform',
    template: '%s | Iminds',
  },
  description: 'A comprehensive learning management system for Indian tuition institutes with student, teacher, and admin portals.',
  keywords: ['education', 'learning', 'tuition', 'online classes', 'India', 'UPI payments', 'GST invoices'],
  authors: [{ name: 'Iminds Team' }],
  creator: 'Iminds',
  publisher: 'Iminds Education Pvt Ltd',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: 'Iminds - Modern Learning Platform',
    description: 'A comprehensive learning management system for Indian tuition institutes.',
    siteName: 'Iminds',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Iminds - Modern Learning Platform',
    description: 'A comprehensive learning management system for Indian tuition institutes.',
    creator: '@iminds',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_VERIFICATION_ID,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      appearance={{
        elements: {
          formButtonPrimary: "bg-primary hover:bg-primary/90",
          card: "bg-card border border-border",
          headerTitle: "text-foreground",
          headerSubtitle: "text-muted-foreground",
          socialButtonsBlockButton: "border border-border hover:bg-accent",
          socialButtonsBlockButtonText: "text-foreground",
          formFieldInput: "bg-background border border-input",
          footerActionLink: "text-primary hover:text-primary/80",
        },
      }}
    >
      <html lang="en" suppressHydrationWarning>
        <body className={inter.className}>
          <Providers>
            {children}
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'hsl(var(--card))',
                  color: 'hsl(var(--card-foreground))',
                  border: '1px solid hsl(var(--border))',
                },
              }}
            />
          </Providers>
        </body>
      </html>
    </ClerkProvider>
  );
}
