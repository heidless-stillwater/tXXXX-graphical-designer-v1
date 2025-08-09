"use client";

import { useFormState } from "react-dom";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { submitContactForm } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin } from "lucide-react";

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

const initialState = {
  message: "",
  errors: undefined,
};

export function Contact() {
  const [state, formAction] = useFormState(submitContactForm, initialState);
  const { toast } = useToast();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  useEffect(() => {
    if (state.message) {
      if(state.errors) {
        toast({
          title: "Error",
          description: state.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success!",
          description: state.message,
        });
        form.reset();
      }
    }
  }, [state, toast, form]);

  return (
    <section id="contact" className="bg-secondary py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">Get in Touch</h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-lg text-muted-foreground">
            Have a project in mind or just want to say hello? We'd love to hear from you.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-6">
             <Card>
                <CardContent className="flex items-center gap-4 p-6">
                    <Mail className="h-8 w-8 text-primary"/>
                    <div>
                        <h3 className="font-headline text-xl font-semibold">Email Us</h3>
                        <a href="mailto:test@test.com" className="text-muted-foreground hover:text-primary">test@test.com</a>
                    </div>
                </CardContent>
             </Card>
             <Card>
                <CardContent className="flex items-center gap-4 p-6">
                    <Phone className="h-8 w-8 text-primary"/>
                    <div>
                        <h3 className="font-headline text-xl font-semibold">Call Us</h3>
                        <a href="tel:1234567890" className="text-muted-foreground hover:text-primary">1234 567 890</a>
                    </div>
                </CardContent>
             </Card>
             <Card>
                <CardContent className="flex items-center gap-4 p-6">
                    <MapPin className="h-8 w-8 text-primary"/>
                    <div>
                        <h3 className="font-headline text-xl font-semibold">Visit Us</h3>
                        <p className="text-muted-foreground">Woodberry Down, London N4 2TG</p>
                    </div>
                </CardContent>
             </Card>
          </div>
          <Card className="p-6 md:p-8">
            <Form {...form}>
              <form action={formAction} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Your Name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="your.email@example.com" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about your project..." rows={6} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" size="lg" className="w-full text-lg" disabled={form.formState.isSubmitting}>
                  Send Message
                </Button>
              </form>
            </Form>
          </Card>
        </div>
      </div>
    </section>
  );
}
