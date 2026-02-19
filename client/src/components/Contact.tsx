import { Phone, Mail, Clock, Send, Loader2, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useMutation } from "@tanstack/react-query";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(8, "Valid phone number required"),
  message: z.string().min(10, "Please provide more details"),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (values: z.infer<typeof formSchema>) => {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Failed to submit");
      }
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Quote Request Sent!",
        description: "We'll get back to you shortly.",
      });
      form.reset();
    },
    onError: (error: Error) => {
      toast({
        title: "Something went wrong",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutation.mutate(values);
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <h2 className="text-primary font-bold tracking-widest uppercase mb-3 text-sm">Get In Touch</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-black text-secondary uppercase mb-8">
              Ready for Clean Gutters?
            </h3>
            <p className="text-muted-foreground text-lg mb-10">
              Don't wait for water damage to occur. Contact us today for a free, no-obligation quote. We respond quickly and offer flexible scheduling.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-heading font-bold uppercase text-secondary mb-1">Call Us</h4>
                  <p className="text-muted-foreground mb-1">Speak directly to our team.</p>
                  <a href="tel:0491167007" className="text-2xl font-bold text-primary hover:underline">0491 167 007</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-heading font-bold uppercase text-secondary mb-1">Email Us</h4>
                  <p className="text-muted-foreground mb-1">Send us your details anytime.</p>
                  <a href="mailto:info@intouchgutters.com" className="text-lg font-medium hover:text-primary transition-colors">info@intouchgutters.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Facebook className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-heading font-bold uppercase text-secondary mb-1">Facebook</h4>
                  <p className="text-muted-foreground mb-1">Follow us for updates and tips.</p>
                  <a href="https://www.facebook.com/profile.php?id=61574353298694" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-primary hover:underline transition-colors">Visit our Facebook Page</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="text-xl font-heading font-bold uppercase text-secondary mb-1">Working Hours</h4>
                  <p className="text-muted-foreground">Mon - Fri: 7:00 AM - 6:00 PM</p>
                  <p className="text-muted-foreground">Sat: 8:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 p-8 md:p-10 rounded-2xl border border-muted">
            <h3 className="text-2xl font-heading font-bold uppercase text-secondary mb-6">Request a Free Quote</h3>
            
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase font-bold text-xs text-secondary/70">Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" className="bg-white h-12" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase font-bold text-xs text-secondary/70">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="john@example.com" className="bg-white h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase font-bold text-xs text-secondary/70">Phone</FormLabel>
                        <FormControl>
                          <Input placeholder="0400 000 000" className="bg-white h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="uppercase font-bold text-xs text-secondary/70">Message / Address</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Please tell us about your property and what you need done..." 
                          className="bg-white min-h-[120px]" 
                          {...field} 
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  size="lg" 
                  disabled={mutation.isPending}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-heading text-xl uppercase tracking-wide"
                >
                  {mutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Request
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </div>

        </div>
      </div>
    </section>
  );
}
