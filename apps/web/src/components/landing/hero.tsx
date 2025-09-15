import { Button } from '@iminds/ui';
import { ArrowRight, Play, Star, Users, BookOpen, Award, Phone } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container relative py-24 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="relative rounded-full border bg-background px-4 py-2 text-sm shadow-sm">
            <span className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              Trusted by 500+ students in Bangalore RR Nagar
            </span>
          </div>
        </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Excellence in
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              {' '}
              Education
            </span>
            <br />
            for 8th, 9th & 10th Standard
          </h1>

          <p className="mb-8 text-lg text-muted-foreground sm:text-xl lg:text-2xl">
            Premier tuition center in Bangalore RR Nagar specializing in CBSE curriculum for classes 8, 9, and 10. 
            Expert teachers, small batch sizes, and proven results.
          </p>

          <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105" 
              asChild
            >
              <Link href="#contact">
                <Phone className="mr-2 h-5 w-5" />
                Contact for Fees
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="border-2 border-primary/20 hover:border-primary/40 hover:bg-primary/5 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105" 
              asChild
            >
              <Link href="#features">
                <Play className="mr-2 h-5 w-5" />
                View Classes
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">500+ Students</h3>
              <p className="text-sm text-muted-foreground">
                Active learners in Bangalore RR Nagar
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">3 Standard Classes</h3>
              <p className="text-sm text-muted-foreground">
                8th, 9th & 10th CBSE curriculum
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Award className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold">98% Success Rate</h3>
              <p className="text-sm text-muted-foreground">
                Board exam results & admissions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
    </section>
  );
}
