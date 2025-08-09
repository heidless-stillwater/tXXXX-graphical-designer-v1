import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section id="cta" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-3xl rounded-lg bg-primary p-10 text-center text-primary-foreground shadow-2xl">
          <h2 className="font-headline text-4xl font-bold">Ready to bring your vision to life?</h2>
          <p className="mt-4 font-body text-lg">
            Let's create something amazing together. We're excited to hear about your project and discuss how we can help you achieve your goals.
          </p>
          <Button asChild variant="secondary" size="lg" className="mt-8 text-lg">
            <Link href="#contact">Let's Talk</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
