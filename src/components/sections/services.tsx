import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Palette, MonitorSmartphone, Printer } from "lucide-react";

const services = [
  {
    icon: <Palette className="h-10 w-10 text-primary" />,
    title: "Brand Identity & Logo Design",
    description: "We craft unique and memorable brand identities that capture your essence and connect with your target audience, starting with a standout logo.",
  },
  {
    icon: <MonitorSmartphone className="h-10 w-10 text-primary" />,
    title: "Web & UI/UX Design",
    description: "Our team designs intuitive, beautiful, and responsive websites that provide an exceptional user experience and drive conversions.",
  },
  {
    icon: <Printer className="h-10 w-10 text-primary" />,
    title: "Print & Packaging",
    description: "From business cards to product packaging, we create stunning print materials that make a tangible impact and leave a lasting impression.",
  },
];

export function Services() {
  return (
    <section id="services" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">Our Creative Services</h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-muted-foreground">
            We offer a comprehensive suite of design services to meet all your creative needs.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="text-center shadow-lg transition-transform hover:scale-105 hover:shadow-2xl">
              <CardHeader>
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                  {service.icon}
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                <p className="mt-2 font-body text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
