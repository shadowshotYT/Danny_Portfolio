"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Send, Code2 } from "lucide-react";
import { motion } from "motion/react";

type ContactMethod = {
  label: string;
  value: string;
  href: string;
  accent: "cyan" | "purple" | "pink";
};

const contactMethods: ContactMethod[] = [
  {
    label: "EMAIL",
    value: "danny.binley@gmail.com",
    href: "mailto:danny.binley@gmail.com",
    accent: "cyan",
  },
  {
    label: "GITHUB",
    value: "shadowshotYT",
    href: "https://github.com/shadowshotYT/",
    accent: "purple",
  },
  {
    label: "LINKEDIN",
    value: "Daniel Binley",
    href: "https://www.linkedin.com/in/daniel-binley-679923119/",
    accent: "pink",
  },
];

const accentStyles = {
  cyan: {
    text: "text-cyan-400",
    border: "hover:border-cyan-400/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(0,229,255,0.08)]",
    icon: "bg-cyan-400/10",
  },
  purple: {
    text: "text-purple-400",
    border: "hover:border-purple-400/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.08)]",
    icon: "bg-purple-400/10",
  },
  pink: {
    text: "text-pink-400",
    border: "hover:border-pink-400/40",
    glow: "group-hover:shadow-[0_0_30px_rgba(255,45,149,0.08)]",
    icon: "bg-pink-400/10",
  },
};

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    const mailtoUrl =
      `mailto:danny.binley@gmail.com?subject=${subject}&body=${body}`;

    window.location.href = mailtoUrl;
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/5 bg-[#080a12] px-6 py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute bottom-0 left-1/2 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-purple-500/[0.05] blur-[130px]" />

        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,229,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.015)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <div className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-cyan-400">
            <span className="h-px w-8 bg-cyan-400" />
            06 / ESTABLISH CONNECTION
          </div>

          <h2 className="max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            LET&apos;S BUILD
            <br />
            SOMETHING{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              DIFFERENT.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
            Have a project in mind, an interesting opportunity, or just want
            to talk technology? My inbox is open.
          </p>
        </motion.div>

        {/* Contact content */}
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Contact links */}
          <div className="space-y-4">
            {contactMethods.map((item, index) => {
              const styles = accentStyles[item.accent];

              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.label === "EMAIL" ? undefined : "_blank"}
                  rel={
                    item.label === "EMAIL"
                      ? undefined
                      : "noopener noreferrer"
                  }
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.12,
                    duration: 0.5,
                  }}
                  whileHover={{ x: 6 }}
                  className={`group flex items-center justify-between rounded-xl border border-white/10 bg-[#111629]/70 p-5 transition-all duration-300 ${styles.border} ${styles.glow}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-lg ${styles.icon}`}
                    >
                      {item.label === "EMAIL" ? (
                        <Mail className={`h-5 w-5 ${styles.text}`} />
                      ) : (
                        <Code2 className={`h-5 w-5 ${styles.text}`} />
                      )}
                    </div>

                    <div>
                      <p className="mb-1 font-mono text-[10px] tracking-[0.2em] text-slate-500">
                        {item.label}
                      </p>

                      <p className="text-sm font-medium text-white">
                        {item.value}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`h-5 w-5 text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 ${styles.text}`}
                  />
                </motion.a>
              );
            })}
          </div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-[#111629]/70 p-6 sm:p-8"
          >
            <div className="mb-8 flex items-center justify-between">
              <div>
                <p className="font-mono text-xs tracking-[0.2em] text-cyan-400">
                  TRANSMISSION TERMINAL
                </p>

                <h3 className="mt-2 text-xl font-semibold text-white">
                  Send a message
                </h3>
              </div>

              <div className="flex items-center gap-2 font-mono text-[10px] text-emerald-400">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                ONLINE
              </div>
            </div>

            <div className="space-y-5">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block font-mono text-xs text-slate-400"
                >
                  YOUR NAME
                </label>

                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-white/10 bg-[#080a12] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-cyan-400/50"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block font-mono text-xs text-slate-400"
                >
                  YOUR EMAIL
                </label>

                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-white/10 bg-[#080a12] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-cyan-400/50"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-xs text-slate-400"
                >
                  MESSAGE
                </label>

                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Tell me what you have in mind..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#080a12] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-600 focus:border-cyan-400/50"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-4 font-mono text-xs font-bold tracking-[0.2em] text-[#080a12] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.2)]"
              >
                TRANSMIT MESSAGE

                <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <p className="text-center font-mono text-[10px] text-slate-600">
                MESSAGE WILL OPEN IN YOUR DEFAULT EMAIL APPLICATION
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}