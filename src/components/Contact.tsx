import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useToast } from "./ui/use-toast";

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.current) {
      setIsSending(true);
      emailjs
        .sendForm(
          "service_ie5j0c9",
          "template_ql0c69v",
          form.current,
          "62ahRpxxd980F7YhG"
        )
        .then(
          () => {
            toast({
              title: "Message Sent!",
              description: "Thank you for reaching out.",
            });
            form.current?.reset();
          },
          (error) => {
            toast({
              title: "Uh oh! Something went wrong.",
              description: "There was a problem with your request.",
              variant: "destructive",
            });
            console.log("FAILED...", error.text);
          }
        )
        .finally(() => {
          setIsSending(false);
        });
    }
  };

  return (
    <section id="contact" className="py-20">
      <div className="section-container">
        <h2 className="font-heading text-3xl font-bold text-center mb-10 uppercase">
          Contact Me
        </h2>
        <form
          ref={form}
          onSubmit={sendEmail}
          className="max-w-xl mx-auto space-y-4"
        >
          <Input type="text" name="user_name" placeholder="Your Name" required />
          <Input
            type="email"
            name="user_email"
            placeholder="Your Email"
            required
          />
          <Textarea name="message" placeholder="Your Message" required />
          <Button type="submit" disabled={isSending}>
            {isSending ? "Sending..." : "Send Message"}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Contact;