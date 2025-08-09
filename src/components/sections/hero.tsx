import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section id="hero" className="bg-secondary">
      <div className="container mx-auto flex min-h-[calc(100vh-5rem)] items-center px-4 text-center md:px-6">
        <div className="mx-auto max-w-3xl space-y-6">
          <h1 className="font-headline text-5xl font-extrabold tracking-tight md:text-7xl">
            Transforming Ideas into Stunning Visuals
          </h1>
          <p className="font-body text-xl text-muted-foreground md:text-2xl">
            We are Design Alchemy, a creative agency specializing in crafting unforgettable brand identities, websites, and marketing materials that drive results.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg" className="text-lg">
              <Link href="#contact">Get a Free Quote</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg">
              <Link href="#services">Our Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
