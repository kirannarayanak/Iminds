import { Button } from '@iminds/ui';
import { ArrowRight, Phone, Mail, MapPin, Star } from 'lucide-react';
import Link from 'next/link';

export function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-8 text-center text-primary-foreground md:p-12">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to transform your institute?
            </h2>
            <p className="mb-8 text-lg opacity-90 sm:text-xl">
              Join thousands of educators who have already made the switch to
              modern learning management.
            </p>

            <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button 
                size="lg" 
                variant="secondary" 
                className="bg-white/95 hover:bg-white text-primary hover:text-primary/90 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-semibold" 
                asChild
              >
                <Link href="/auth/register">
                  <Star className="mr-2 h-5 w-5" />
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white/30 hover:border-white/50 bg-white/10 hover:bg-white/20 text-white hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-semibold" 
                asChild
              >
                <Link href="#contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Schedule Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="flex items-center justify-center gap-3 bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-all duration-300">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium">Call Us</div>
                  <div className="text-sm opacity-90">+919886150210</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-all duration-300">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium">Email Us</div>
                  <div className="text-sm opacity-90">hello@iminds.com</div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-all duration-300">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="text-left">
                  <div className="text-sm font-medium">Visit Us</div>
                  <div className="text-sm opacity-90">Bangalore, Karnataka</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
