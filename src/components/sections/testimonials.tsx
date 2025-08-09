import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    quote: "Working with Design Alchemy was a game-changer. Their creativity and attention to detail elevated our brand beyond our wildest expectations. The new design has received nothing but compliments!",
    name: "Jane Doe",
    company: "CEO, Tech Innovators",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "woman smiling",
  },
  {
    quote: "The team is not only incredibly talented but also a pleasure to work with. They listened to our needs and delivered a website that is both beautiful and highly functional. Our traffic has doubled!",
    name: "John Smith",
    company: "Founder, Fresh Eats",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "man portrait",
  },
  {
    quote: "From logo concept to final packaging, the process was seamless and professional. Design Alchemy understood our vision perfectly and brought it to life with stunning results.",
    name: "Samantha Lee",
    company: "Marketing Director, Style Co.",
    avatar: "https://placehold.co/100x100.png",
    aiHint: "professional woman",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">What Our Clients Say</h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-muted-foreground">
            We're proud to have partnered with amazing businesses. Here's what they think about our work.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="flex flex-col justify-between shadow-lg">
              <CardContent className="p-6">
                <blockquote className="border-l-4 border-primary pl-4 font-body text-lg italic text-muted-foreground">
                  "{testimonial.quote}"
                </blockquote>
                <div className="mt-6 flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.aiHint} />
                    <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-headline font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
