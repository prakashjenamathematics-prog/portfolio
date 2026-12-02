import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaCheckCircle,
  FaExclamationCircle,
  FaCopy,
  FaCheck,
  FaDownload,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("prakashjena.mathematics@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:prakashjena.mathematics@gmail.com";
    }
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    emailjs
      .sendForm(
        "service_l18hp4p",
        "template_q6o395s",
        form.current,
        "MlV7WsFPH5qjo0g1o"
      )
      .then(() => {
        setStatus({
          type: "success",
          message: "Message sent. Thank you for reaching out.",
        });
        form.current?.reset();
        setLoading(false);
      })
      .catch(() => {
        setStatus({
          type: "error",
          message:
            "Could not deliver via form. Please email prakashjena.mathematics@gmail.com directly.",
        });
        setLoading(false);
      });
  };

  return (
    <>
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
              07 / Contact
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Let&apos;s Connect
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              Available for Cloud Infrastructure, Linux, Backend, and Full-Stack
              Engineering roles or collaborations.
            </p>
          </div>

          <div className="mt-10 grid lg:grid-cols-12 gap-8">
            {/* Direct Channels */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-[#e5e2da] bg-[#f6f5f0] p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14532d] text-white">
                      <FaEnvelope />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-slate-500">
                        Email
                      </p>
                      <a
                        href="mailto:prakashjena.mathematics@gmail.com"
                        className="block text-sm font-semibold text-slate-900 truncate hover:text-[#14532d]"
                      >
                        prakashjena.mathematics@gmail.com
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#d6d3c9] bg-white text-slate-700 hover:border-slate-900"
                  >
                    {copied ? <FaCheck className="text-[#14532d]" /> : <FaCopy />}
                  </button>
                </div>
              </div>

              <a
                href="tel:+919078934709"
                className="flex items-center gap-3.5 rounded-2xl border border-[#e5e2da] bg-[#f6f5f0] p-5 transition-colors hover:border-[#14532d]/40 hover:bg-white"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-white">
                  <FaPhone />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase text-slate-500">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    +91-9078934709
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-[#e5e2da] bg-[#f6f5f0] p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-[#e5e2da] text-[#14532d]">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase text-slate-500">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    Bengaluru, Karnataka, India
                  </p>
                </div>
              </div>

              {/* Resume Card */}
              <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5 text-white flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase text-emerald-300">
                    Curriculum Vitae
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    Prakash Jena — Updated PDF
                  </p>
                </div>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-100"
                >
                  <FaDownload className="text-[11px]" />
                  PDF
                </a>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://github.com/prakashjenamathematics-prog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:text-slate-900"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/prakash-jena90789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-[#14532d] hover:text-[#14532d]"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Form */}
            <form
              ref={form}
              onSubmit={sendEmail}
              className="lg:col-span-7 rounded-2xl border border-[#e5e2da] bg-[#f6f5f0] p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block mb-1.5 text-sm font-semibold text-slate-800"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full min-h-[44px] rounded-xl border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block mb-1.5 text-sm font-semibold text-slate-800"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] rounded-xl border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block mb-1.5 text-sm font-semibold text-slate-800"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="title"
                  required
                  placeholder="Role, project, or collaboration"
                  className="w-full min-h-[44px] rounded-xl border border-[#d6d3c9] bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block mb-1.5 text-sm font-semibold text-slate-800"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-[#d6d3c9] bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 resize-none focus:border-[#14532d] focus:outline-none focus:ring-2 focus:ring-[#14532d]/20"
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : "border-rose-200 bg-rose-50 text-rose-900"
                  }`}
                >
                  {status.type === "success" ? (
                    <FaCheckCircle className="shrink-0" />
                  ) : (
                    <FaExclamationCircle className="shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full min-h-[46px] rounded-xl bg-[#14532d] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e2dfd6] bg-[#f6f5f0] py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <p className="font-mono text-xs">
            © {new Date().getFullYear()} Prakash Jena · Bengaluru, India
          </p>
          <div className="flex items-center gap-5 text-xs font-medium">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#14532d]"
            >
              Resume
            </a>
            <a
              href="https://github.com/prakashjenamathematics-prog"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#14532d]"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/prakash-jena90789"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#14532d]"
            >
              LinkedIn
            </a>
            <a
              href="#home"
              className="font-semibold text-slate-900 hover:text-[#14532d]"
            >
              Top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
