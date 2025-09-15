import { Button } from '@iminds/ui';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@iminds/ui';
import { Phone, Mail, MapPin, Clock, Users, BookOpen, Award } from 'lucide-react';
import Link from 'next/link';

const classInfo = [
  {
    class: '8th Standard',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    duration: '1 Year',
    icon: BookOpen,
  },
  {
    class: '9th Standard',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    duration: '1 Year',
    icon: BookOpen,
  },
  {
    class: '10th Standard',
    subjects: ['Mathematics', 'Science', 'English', 'Social Studies'],
    duration: '1 Year',
    icon: BookOpen,
  },
];

const contactInfo = [
  {
    title: 'Call for Fees',
    description: 'Get detailed fee structure and payment options',
    icon: Phone,
    value: '+919886150210',
    action: 'Call Now',
  },
  {
    title: 'Email Inquiry',
    description: 'Send us your questions about admission',
    icon: Mail,
    value: 'admissions@iminds.com',
    action: 'Send Email',
  },
  {
    title: 'Visit Center',
    description: 'Walk-in for consultation and admission',
    icon: MapPin,
    value: 'RR Nagar, Bangalore',
    action: 'Get Directions',
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Contact for Fees & Admission
          </h2>
          <p className="text-lg text-muted-foreground">
            Get detailed fee structure and admission information for classes 8, 9, and 10. 
            Contact us for personalized consultation and batch availability.
          </p>
        </div>

        {/* Class Information */}
        <div className="mt-16">
          <h3 className="mb-8 text-center text-2xl font-bold">Available Classes</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {classInfo.map((info) => (
              <Card key={info.class} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{info.class}</CardTitle>
                  <CardDescription>CBSE Curriculum</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="text-sm font-medium">Subjects:</div>
                    <div className="text-sm text-muted-foreground">
                      {info.subjects.join(', ')}
                    </div>
                    <div className="text-sm font-medium">Duration: {info.duration}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-16">
          <h3 className="mb-8 text-center text-2xl font-bold">Contact for Admission</h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {contactInfo.map((info) => (
              <Card key={info.title} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <info.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{info.title}</CardTitle>
                  <CardDescription>{info.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-sm font-medium">{info.value}</div>
                    <Button className="w-full" asChild>
                      <Link href="#contact">
                        {info.action}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-16 rounded-lg bg-muted/30 p-8">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="mb-4 text-2xl font-bold">Why Choose Us?</h3>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="flex flex-col items-center">
                <Users className="mb-2 h-8 w-8 text-primary" />
                <div className="text-lg font-semibold">500+ Students</div>
                <div className="text-sm text-muted-foreground">Successfully guided</div>
              </div>
              <div className="flex flex-col items-center">
                <Award className="mb-2 h-8 w-8 text-primary" />
                <div className="text-lg font-semibold">98% Success Rate</div>
                <div className="text-sm text-muted-foreground">Board exam results</div>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="mb-2 h-8 w-8 text-primary" />
                <div className="text-lg font-semibold">Flexible Timings</div>
                <div className="text-sm text-muted-foreground">Morning & evening batches</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground">
            Limited seats available. Contact us today for admission and fee details.
          </p>
        </div>
      </div>
    </section>
  );
}