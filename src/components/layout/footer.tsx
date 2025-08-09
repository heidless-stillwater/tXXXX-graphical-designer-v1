import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/logo";
import { Twitter, Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo className="h-8 w-auto" />
              <span className="font-headline text-2xl font-bold">Design Alchemy</span>
            </Link>
            <p className="text-muted-foreground">
              Crafting visually stunning and effective designs to elevate your brand. We are passionate about creativity and dedicated to our clients' success.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-headline text-lg font-semibold">Contact Info</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="mailto:test@test.com" className="hover:text-primary">test@test.com</a></li>
              <li><a href="tel:1234567890" className="hover:text-primary">1234 567 890</a></li>
              <li>Woodberry Down, London N4 2TG</li>
              <li><a href="https://website.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">website.com</a></li>
            </ul>
            <h3 className="mb-4 mt-6 font-headline text-lg font-semibold">Legal</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#" className="hover:text-primary">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary">Terms of Service</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-headline text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li><Link href="#about" className="hover:text-primary">About</Link></li>
              <li><Link href="#services" className="hover:text-primary">Services</Link></li>
              <li><Link href="#ai-pro-tips" className="hover:text-primary">AI Pro Tips</Link></li>
              <li><Link href="#testimonials" className="hover:text-primary">Testimonials</Link></li>
              <li><Link href="#contact" className="hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-headline text-lg font-semibold">Stay Updated</h3>
            <p className="mb-4 text-muted-foreground">Subscribe to our newsletter for the latest design trends and tips.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Your email" className="flex-1 bg-background" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between">
          <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Design Alchemy. All rights reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0">
            <Link href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary"><Linkedin className="h-5 w-5" /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
