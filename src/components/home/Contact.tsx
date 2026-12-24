"use client";

import type { FormEvent } from "react";

import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  ArrowUpRight,
  Send,
} from "lucide-react";

import { FaGithub, FaLinkedin, FaFacebook, FaInstagram } from "react-icons/fa";

// Contact Information
const contactInfo = [
  {
    label: "EMAIL",
    value: "anik8187@gmail.com",
    href: "mailto:anik8187@gmail.com",
    icon: Mail,
    color: "text-[#E52B35]",
    bg: "bg-[#E52B35]/10",
  },
  {
    label: "PHONE",
    value: "+880 1793085564",
    href: "tel:+8801793085564",
    icon: Phone,
    color: "text-[#315C91]",
    bg: "bg-[#315C91]/10",
  },
  {
    label: "WHATSAPP",
    value: "+880 1793085564",
    href: "https://wa.me/8801793085564",
    icon: MessageCircle,
    color: "text-[#347653]",
    bg: "bg-[#347653]/10",
  },
  {
    label: "LOCATION",
    value: "Bangladesh",
    href: "https://www.google.com/maps/search/?api=1&query=Bangladesh",
    icon: MapPin,
    color: "text-[#B58A19]",
    bg: "bg-[#F2C94C]/15",
  },
];

// Social Media Links
const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/saifulanik191",
    icon: FaGithub,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    icon: FaLinkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/",
    icon: FaFacebook,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    icon: FaInstagram,
  },
];

export default function Contact() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    const mailSubject = encodeURIComponent(String(subject));

    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    );

    window.location.href = `mailto:anik8187@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#F3F8F4] py-20 sm:py-24"
    >
      {/* Decorative Background Shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#347653]/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#E52B35]/10 blur-3xl"
      />

      {/* Same Container Width as Navbar */}
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#347653]/15 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#347653] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#E52B35]" />
            Get In Touch
          </span>

          <h2
            id="contact-heading"
            className="mt-5 text-3xl font-bold tracking-tight text-[#202124] sm:text-4xl lg:text-5xl"
          >
            Let&apos;s Work{" "}
            <span className="font-display italic text-[#E52B35]">Together</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            Have a project in mind? Let&apos;s discuss how I can help you build
            something amazing.
          </p>
        </div>

        {/* Contact Content - Full Container Width */}
        <div className="grid w-full items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-12">
          {/* Left: Contact Information */}
          <div className="pt-2">
            <h3 className="mb-6 text-xl font-bold text-[#202124]">
              Contact Information
            </h3>

            <div className="space-y-4">
              {contactInfo.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={
                      item.label === "WHATSAPP" || item.label === "LOCATION"
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#347653]/30 hover:shadow-lg"
                  >
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${item.bg} ${item.color} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon size={21} />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-xs font-semibold tracking-wider text-gray-400">
                        {item.label}
                      </span>

                      <span className="mt-1 block truncate text-sm font-bold text-[#202124] transition-colors group-hover:text-[#347653] sm:text-base">
                        {item.value}
                      </span>
                    </span>

                    <ArrowUpRight
                      size={18}
                      className="shrink-0 text-gray-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#E52B35]"
                    />
                  </a>
                );
              })}
            </div>

            {/* Social Links */}
            <div className="mt-9">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-gray-500">
                Follow Me
              </p>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#E52B35] hover:bg-[#E52B35] hover:text-white hover:shadow-md"
                    >
                      <Icon size={19} />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_15px_50px_rgba(32,33,36,0.07)] sm:p-9">
            <div className="mb-7">
              <h3 className="text-xl font-bold text-[#202124]">
                Send a Message
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Fill out the form and tell me about your project.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name and Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Your Name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    required
                    autoComplete="name"
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#202124] outline-none transition-all placeholder:text-gray-400 focus:border-[#347653] focus:bg-white focus:ring-4 focus:ring-[#347653]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-semibold text-gray-700"
                  >
                    Your Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    required
                    autoComplete="email"
                    className="w-full rounded-xl border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#202124] outline-none transition-all placeholder:text-gray-400 focus:border-[#347653] focus:bg-white focus:ring-4 focus:ring-[#347653]/10"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Subject
                </label>

                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project Inquiry"
                  required
                  className="w-full rounded-xl border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#202124] outline-none transition-all placeholder:text-gray-400 focus:border-[#347653] focus:bg-white focus:ring-4 focus:ring-[#347653]/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project..."
                  required
                  className="w-full resize-none rounded-xl border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm text-[#202124] outline-none transition-all placeholder:text-gray-400 focus:border-[#347653] focus:bg-white focus:ring-4 focus:ring-[#347653]/10"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#2F6B4E] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#E52B35]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#C91F2A] hover:shadow-xl hover:shadow-[#E52B35]/25 active:translate-y-0"
              >
                Send Message
                <Send
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-xs text-gray-400">
                Your message will be prepared in your default email app.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
