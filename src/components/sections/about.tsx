import Image from "next/image";

export function About() {
  return (
    <section id="about" className="py-16 md:py-24">
      <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6">
        <div className="order-2 md:order-1">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">About Design Alchemy</h2>
          <p className="mt-4 font-body text-lg text-muted-foreground">
            We believe that great design is born from a blend of strategy, creativity, and a little bit of magic. Founded on the principle of transforming complex ideas into clear, compelling visuals, Design Alchemy is more than just a design studio—we're your creative partners.
          </p>
          <p className="mt-4 font-body text-lg text-muted-foreground">
            Our team is dedicated to understanding your vision and translating it into a powerful brand presence that resonates with your audience and helps your business thrive.
          </p>
        </div>
        <div className="order-1 md:order-2">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Design Alchemy team collaborating"
            data-ai-hint="team collaboration"
            width={600}
            height={400}
            className="mx-auto rounded-lg shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}
