"use client";
import { ChevronRight, Loader2, Mail } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import React from "react";
import { Label } from "./ui/label";
import { Input } from "./ui/ace-input";
import { Textarea } from "./ui/ace-textarea";
import { cn } from "@/lib/utils";
import { useToast } from "./ui/use-toast";
import { Button } from "./ui/button";
import { config } from "@/data/config";

type ContactChannel = "email" | "whatsapp";

const ContactForm = () => {
  const [channel, setChannel] = React.useState<ContactChannel>("email");
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (channel === "whatsapp") {
      const trimmedName = fullName.trim();
      const trimmedMessage = message.trim();
      if (trimmedName.length < 2 || trimmedMessage.length < 5) {
        toast({
          title: "Incomplete fields",
          description:
            "Please fill in your name and message before opening WhatsApp.",
          className: cn(
            "top-0 w-full flex justify-center fixed md:max-w-7xl md:top-4 md:right-4"
          ),
          variant: "destructive",
        });
        return;
      }

      const text = `Halo Nabil, saya ${trimmedName}.\n\n${trimmedMessage}`;
      const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      toast({
        title: "Opening WhatsApp...",
        description: "Your message is ready to send via WhatsApp.",
        variant: "default",
        className: cn("top-0 mx-auto flex fixed md:top-4 md:right-4"),
      });
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok || data.error || data.resendError) {
        throw new Error(data.error || "Failed to send email.");
      }
      toast({
        title: "Email sent!",
        description: "Thank you! I'll get back to you as soon as possible.",
        variant: "default",
        className: cn("top-0 mx-auto flex fixed md:top-4 md:right-4"),
      });
      setFullName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      toast({
        title: "Failed to send email",
        description:
          err instanceof Error
            ? err.message
            : "Something went wrong! Please check the fields or try WhatsApp.",
        className: cn(
          "top-0 w-full flex justify-center fixed md:max-w-7xl md:top-4 md:right-4"
        ),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="min-w-7xl mx-auto sm:mt-4" onSubmit={handleSubmit}>
      {/* Channel Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1 mb-5 rounded-lg bg-slate-200/70 dark:bg-zinc-900 border border-slate-300/60 dark:border-zinc-800">
        <button
          type="button"
          onClick={() => setChannel("email")}
          className={cn(
            "flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all",
            channel === "email"
              ? "bg-white text-slate-900 shadow-sm dark:bg-zinc-800 dark:text-white"
              : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white"
          )}
        >
          <Mail className="w-4 h-4" />
          <span>Email</span>
        </button>
        <button
          type="button"
          onClick={() => setChannel("whatsapp")}
          className={cn(
            "flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all",
            channel === "whatsapp"
              ? "bg-emerald-600 text-white shadow-sm"
              : "text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-white"
          )}
        >
          <SiWhatsapp className="w-4 h-4" />
          <span>WhatsApp</span>
        </button>
      </div>

      <div
        className={cn(
          "grid gap-4 mb-4",
          channel === "email" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        )}
      >
        <LabelInputContainer>
          <Label htmlFor="fullname">Full name</Label>
          <Input
            id="fullname"
            placeholder="Your Name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </LabelInputContainer>
        {channel === "email" && (
          <LabelInputContainer>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              placeholder="you@example.com"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </LabelInputContainer>
        )}
      </div>

      <div className="grid w-full gap-1.5 mb-4">
        <Label htmlFor="content">Your Message</Label>
        <Textarea
          placeholder={
            channel === "whatsapp"
              ? "Write your WhatsApp message..."
              : "Tell me about your project..."
          }
          id="content"
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <p className="text-sm text-muted-foreground">
          I&apos;ll never share your data with anyone else. Pinky promise!
        </p>
      </div>

      <Button
        disabled={loading}
        className={cn(
          "relative group/btn block w-full text-white rounded-md h-10 font-medium",
          channel === "whatsapp"
            ? "bg-gradient-to-br from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset]"
            : "bg-gradient-to-br from-black dark:from-zinc-900 dark:to-zinc-900 to-neutral-600 dark:bg-zinc-800 shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:shadow-[0px_1px_0px_0px_var(--zinc-800)_inset,0px_-1px_0px_0px_var(--zinc-800)_inset]"
        )}
        type="submit"
      >
        {loading ? (
          <div className="flex items-center justify-center">
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            <p>Please wait</p>
          </div>
        ) : channel === "whatsapp" ? (
          <div className="flex items-center justify-center gap-2">
            <SiWhatsapp className="w-4 h-4" />
            <span>Send via WhatsApp</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <Mail className="w-4 h-4" />
            <span>Send via Email</span>
            <ChevronRight className="w-4 h-4" />
          </div>
        )}
        <BottomGradient />
      </Button>
    </form>
  );
};

export default ContactForm;

const LabelInputContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div className={cn("flex flex-col space-y-2 w-full", className)}>
      {children}
    </div>
  );
};

const BottomGradient = () => {
  return (
    <>
      <span className="group-hover/btn:opacity-100 block transition duration-500 opacity-0 absolute h-px w-full -bottom-px inset-x-0 bg-gradient-to-r from-transparent via-brand to-transparent" />
      <span className="group-hover/btn:opacity-100 blur-sm block transition duration-500 opacity-0 absolute h-px w-1/2 mx-auto -bottom-px inset-x-10 bg-gradient-to-r from-transparent orange-400 to-transparent" />
    </>
  );
};
