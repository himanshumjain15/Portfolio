"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { personalInfo } from "@/data/portfolio";

export function ContactSection() {
  const [formState, setFormState] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const message = formData.get("message") as string;

    setFormState("sending");

    setTimeout(() => {
      window.location.href = `mailto:${personalInfo.email}?subject=Portfolio Contact from ${name}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      setFormState("sent");
      setTimeout(() => setFormState("idle"), 3000);
    }, 800);
  };

  const socialLinks = [
    { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Mail, label: "Alternate Email", value: personalInfo.emailAlt, href: `mailto:${personalInfo.emailAlt}` },
    { icon: Github, label: "GitHub", value: "himanshumjain15", href: personalInfo.github },
    { icon: Linkedin, label: "LinkedIn", value: "himanshumjain15", href: personalInfo.linkedin },
    { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { icon: MapPin, label: "Location", value: personalInfo.location, href: "#" },
  ];

  return (
    <section id="contact" className="relative pt-24 md:pt-32 pb-16">
      <div className="max-w-[1120px] mx-auto px-6">
        {/* Gradient call-to-action */}
        <ScrollReveal>
          <div
            className="relative overflow-hidden rounded-3xl px-8 py-10 md:px-14 md:py-14 text-[#0B1220]"
            style={{ background: "linear-gradient(110deg, var(--mint), var(--sky))" }}
          >
            <div
              className="absolute -right-16 -bottom-24 w-80 h-80 rounded-full bg-white/20 blur-3xl pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
              <div className="flex-1">
                <h2 className="text-[32px] md:text-[40px] leading-[1.1]">
                  Working on something interesting? Let&apos;s talk.
                </h2>
                <p className="mt-4 text-[16px] md:text-[17px] text-[#0B1220]/80 max-w-[560px] leading-relaxed">
                  I am always open to discussing data science projects, research collaborations,
                  or opportunities in applied ML and analytics.
                </p>
              </div>
              <a href={`mailto:${personalInfo.email}`} className="btn-dark self-start md:self-center">
                Contact Me
                <ArrowUpRight size={16} className="arrow-up-right" />
              </a>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Direct links */}
          <ScrollReveal>
            <div className="portfolio-card p-6 md:p-8 h-full">
              <h3 className="text-[24px] text-text-primary">Reach me directly</h3>
              <ul className="mt-6 space-y-1">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.href.startsWith("http") ? "_blank" : undefined}
                      rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-4 p-3 -mx-3 rounded-2xl hover:bg-white/[0.04] transition-colors"
                    >
                      <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-white/[0.05] border border-border-subtle text-[color:var(--mint)]">
                        <link.icon size={18} />
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-[12px] uppercase tracking-[0.1em] text-text-tertiary">
                          {link.label}
                        </span>
                        <span className="block text-[15px] text-text-primary truncate group-hover:text-[color:var(--mint)] transition-colors">
                          {link.value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-start gap-3 rounded-2xl p-4 bg-emerald-400/[0.07] border border-emerald-300/20">
                <span className="relative flex h-2 w-2 mt-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                <p className="text-[14px] text-text-secondary">
                  <span className="font-semibold text-text-primary">Currently available.</span> Open to
                  internship and full-time roles in Data Science, Data Engineering, and Applied ML.
                  Open to relocate.
                </p>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact form */}
          <ScrollReveal delay={80}>
            <form onSubmit={handleSubmit} className="portfolio-card p-6 md:p-8 h-full flex flex-col gap-4">
              <h3 className="text-[24px] text-text-primary mb-2">Send a message</h3>
              <div className="form-field">
                <input id="contact-name" type="text" name="name" placeholder=" " required autoComplete="name" />
                <label htmlFor="contact-name">Your Name</label>
              </div>
              <div className="form-field">
                <input id="contact-email" type="email" name="email" placeholder=" " required autoComplete="email" />
                <label htmlFor="contact-email">Email Address</label>
              </div>
              <div className="form-field flex-1">
                <textarea id="contact-message" name="message" rows={5} placeholder=" " required className="h-full resize-none" />
                <label htmlFor="contact-message">Message</label>
              </div>
              <button
                type="submit"
                disabled={formState === "sending"}
                className="btn-primary w-full justify-center"
              >
                {formState === "idle" && (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
                {formState === "sending" && "Opening your mail app…"}
                {formState === "sent" && (
                  <>
                    <Check size={16} />
                    Sent!
                  </>
                )}
              </button>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
