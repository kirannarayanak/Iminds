import { Card, CardContent } from '@iminds/ui';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Parent of Class 10 Student',
    location: 'RR Nagar, Bangalore',
    content:
      'My daughter scored 95% in her 10th board exams thanks to the excellent teaching at Iminds. The small batch size and individual attention made all the difference. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Rajesh Kumar',
    role: 'Parent of Class 9 Student',
    location: 'RR Nagar, Bangalore',
    content:
      'The teachers are very experienced and the study materials are comprehensive. My son\'s confidence has improved significantly. The regular tests and assessments help track progress.',
    rating: 5,
  },
  {
    name: 'Anita Singh',
    role: 'Parent of Class 8 Student',
    location: 'RR Nagar, Bangalore',
    content:
      'The doubt clearing sessions are very helpful. Teachers take time to explain concepts clearly. My child\'s grades have improved in all subjects. Great investment!',
    rating: 5,
  },
  {
    name: 'Vikram Patel',
    role: 'Parent of Class 10 Student',
    location: 'RR Nagar, Bangalore',
    content:
      'The mock tests and previous year papers helped my daughter prepare well for board exams. She got admission to her dream college. Thank you Iminds!',
    rating: 5,
  },
  {
    name: 'Meera Reddy',
    role: 'Parent of Class 9 Student',
    location: 'RR Nagar, Bangalore',
    content:
      'The flexible timings work perfectly with our schedule. The teachers are patient and understanding. My son enjoys coming to classes. Excellent coaching center!',
    rating: 5,
  },
  {
    name: 'Amit Jain',
    role: 'Parent of Class 8 Student',
    location: 'RR Nagar, Bangalore',
    content:
      'The parent-teacher communication is excellent. Regular updates about my child\'s progress through WhatsApp. The study materials and notes are very helpful.',
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-muted/30">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by Parents in Bangalore RR Nagar
          </h2>
          <p className="text-lg text-muted-foreground">
            See what parents have to say about their children's success with
            our coaching classes.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative">
              <CardContent className="pt-6">
                <div className="mb-4 flex items-center gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                <div className="mb-4">
                  <Quote className="h-8 w-8 text-primary/20" />
                </div>

                <blockquote className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  "{testimonial.content}"
                </blockquote>

                <div className="border-t pt-4">
                  <div className="font-semibold text-sm">{testimonial.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.role}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.location}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">4.9/5</span>
            <span className="text-muted-foreground">
              average rating from 500+ parent reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
 