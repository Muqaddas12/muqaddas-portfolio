"use client";

import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedinIn, FaPaperPlane } from "react-icons/fa";
import { profile } from "./portfolioData";

const contactLinks = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <FaEnvelope /> },
  { label: "GitHub", value: "github.com/Muqaddas12", href: profile.github, icon: <FaGithub /> },
  { label: "LinkedIn", value: "muqaddas-malik", href: profile.linkedin, icon: <FaLinkedinIn /> },
];

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.target);

    try {
      const response = await fetch("https://formspree.io/f/xvgqypag", {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      setSubmitted(true);
      event.target.reset();
    } catch {
      setError("Message could not be sent right now. Please email me directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-shell pb-20">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="section-kicker">Direct Channels</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#161615] sm:text-3xl">
            Have a role, project, or interview inquiry?
          </h2>
          <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-[#52524E]">
            Send a note through the form and I will reply promptly, or reach out
            directly via email, GitHub, or LinkedIn.
          </p>

          <div className="mt-7 grid gap-3">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className="flex items-center gap-4 rounded-xl border border-[#E4E0D8] bg-white p-4 transition hover:border-[#161615]"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-[#E4E0D8] bg-[#FAF8F5] text-[#C2410C]">
                  {link.icon}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold text-[#161615]">{link.label}</span>
                  <span className="block truncate text-sm text-[#52524E]">{link.value}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[#E4E0D8] bg-white p-6 md:p-8">
          {submitted ? (
            <div
              role="status"
              aria-live="polite"
              className="rounded-lg border border-[#BBF7D0] bg-[#ECFDF5] p-5 text-sm font-medium text-[#166534]"
            >
              Your message has been sent. Thank you for reaching out — I will get back to you soon.
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              aria-labelledby="contact-form-heading"
              className="space-y-5"
            >
              <h3 id="contact-form-heading" className="text-lg font-bold text-[#161615]">
                Send a message
              </h3>

              <div>
                <label className="block text-sm font-semibold text-[#161615]" htmlFor="name">
                  Name <span className="text-[#C2410C]" aria-hidden="true">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  enterKeyHint="next"
                  required
                  className="mt-1.5 min-h-[48px] w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-2.5 text-base text-[#161615] transition focus:border-[#161615] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#161615]" htmlFor="email">
                  Email <span className="text-[#C2410C]" aria-hidden="true">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  required
                  className="mt-1.5 min-h-[48px] w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-2.5 text-base text-[#161615] transition focus:border-[#161615] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#161615]" htmlFor="message">
                  Message <span className="text-[#C2410C]" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  required
                  className="mt-1.5 w-full rounded-lg border border-[#D8D3C8] bg-[#FAF8F5] px-4 py-3 text-base text-[#161615] transition focus:border-[#161615] focus:bg-white focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" aria-live="assertive" className="text-sm font-medium text-[#DC2626]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-lg bg-[#161615] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition hover:bg-[#C2410C] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <FaPaperPlane className="text-xs" />
                {loading ? "Sending..." : "Send message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
