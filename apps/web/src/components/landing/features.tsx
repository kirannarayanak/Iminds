import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@iminds/ui';
import {
  BookOpen,
  Calculator,
  Users,
  Award,
  Clock,
  MessageSquare,
  FileText,
  BarChart3,
  Target,
  GraduationCap,
  Brain,
  CheckCircle,
} from 'lucide-react';

const features = [
  {
    title: '8th Standard Classes',
    description: 'Comprehensive CBSE curriculum for class 8 with Mathematics, Science, English, and Social Studies.',
    icon: BookOpen,
  },
  {
    title: '9th Standard Classes',
    description: 'Advanced preparation for class 9 with focus on board exam foundation and conceptual clarity.',
    icon: Calculator,
  },
  {
    title: '10th Standard Classes',
    description: 'Intensive board exam preparation for class 10 with mock tests and previous year papers.',
    icon: GraduationCap,
  },
  {
    title: 'Small Batch Sizes',
    description: 'Maximum 15-20 students per batch ensuring individual attention and personalized learning.',
    icon: Users,
  },
  {
    title: 'Expert Teachers',
    description: 'Qualified and experienced teachers with proven track record in CBSE curriculum.',
    icon: Award,
  },
  {
    title: 'Regular Tests & Assessments',
    description: 'Weekly tests, monthly assessments, and mock board exams to track progress.',
    icon: FileText,
  },
  {
    title: 'Doubt Clearing Sessions',
    description: 'Dedicated doubt clearing sessions and one-on-one support for struggling students.',
    icon: MessageSquare,
  },
  {
    title: 'Study Materials',
    description: 'Comprehensive study materials, notes, and practice papers provided to all students.',
    icon: BookOpen,
  },
  {
    title: 'Parent Communication',
    description: 'Regular updates to parents about student progress through WhatsApp and meetings.',
    icon: MessageSquare,
  },
  {
    title: 'Flexible Timings',
    description: 'Morning and evening batches available to accommodate different schedules.',
    icon: Clock,
  },
  {
    title: 'Result Tracking',
    description: 'Detailed progress reports and performance analytics for each student.',
    icon: BarChart3,
  },
  {
    title: 'Success Guarantee',
    description: 'Proven track record with 98% of students achieving their target grades.',
    icon: CheckCircle,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Comprehensive Education for Classes 8, 9 & 10
          </h2>
          <p className="text-lg text-muted-foreground">
            Specialized CBSE curriculum coaching in Bangalore RR Nagar with expert teachers, 
            small batches, and proven results for board exam success.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="relative overflow-hidden">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Join 500+ successful students who have achieved their academic goals with us...
          </p>
        </div>
      </div>
    </section>
  );
}
