import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaDownload,
  FaCopy,
  FaCheck,
} from "react-icons/fa";
import {
  SambalpuriTopBorder,
  BandhaBullet,
  PasapalliCornerInlays,
} from "../Sambalpuri/SambalpuriMotifs";

export default function Contact() {
  const form = useRef(null);
  const [loading, setLoading] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("prakashjena.mathematics@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:prakashjena.mathematics@gmail.com";
    }
  };

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText("+91-9078934709");
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    } catch {
      window.location.href = "tel:+919078934709";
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
          message: "Thank you — your message has been delivered.",
        });
        form.current?.reset();
        setLoading(false);
      })
      .catch(() => {
        setStatus({
          type: "error",
          message:
            "Unable to send right now. Please write directly to prakashjena.mathematics@gmail.com.",
        });
        setLoading(false);
      });
  };

  return (
    <>
      <section id="contact" className="section-pad loom-band">
        <div className="site-container">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <BandhaBullet />
              <h2 className="fluid-h2 font-bold text-[#F4EFE6]">
                Get in Touch
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#C5BEB2]">
              Open to Java &amp; Python Backend, Full-Stack Development, Applied
              AI, and Cloud Infrastructure roles, internships, and collaborative
              technical projects.
            </p>
          </div>

          <div className="mt-7 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Direct Contact Loom Card */}
            <div className="loom-card min-w-0 lg:col-span-5 p-5 sm:p-7 flex flex-col justify-between overflow-hidden">
              <PasapalliCornerInlays />

              <div>
                <p className="mt-1 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#E2A03F]">
                  Direct Details
                </p>
                <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
                  <h3 className="font-serif text-xl font-bold text-[#F4EFE6]">
                    Prakash Jena
                  </h3>
                  <span className="font-odia text-sm text-[#E2A03F]">
                    ପ୍ରକାଶ ଜେନା
                  </span>
                </div>
                <p className="mt-2 prose-justify text-xs sm:text-sm leading-6 text-[#C5BEB2]">
                  Feel free to reach out directly by email or phone, review my
                  uploaded resume, or explore my code repositories on GitHub.
                </p>

                <div className="mt-6 space-y-4 text-xs sm:text-sm">
                  {/* Email with One-Click Copy */}
                  <div className="flex items-start justify-between gap-2.5 pb-3.5 border-b border-[#E2A03F]/15">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <FaEnvelope className="mt-1 shrink-0 text-[#E2A03F]" />
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E968A]">
                          Email
                        </p>
                        <a
                          href="mailto:prakashjena.mathematics@gmail.com"
                          className="block font-medium text-[#F4EFE6] break-all hover:text-[#E2A03F] transition-colors"
                        >
                          prakashjena.mathematics@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      title="Copy email"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2A03F]/30 bg-[#100E12] text-[#C5BEB2] transition-colors hover:border-[#E2A03F] hover:text-[#F4EFE6]"
                    >
                      {copiedEmail ? (
                        <FaCheck className="text-xs text-[#7C9070]" />
                      ) : (
                        <FaCopy className="text-xs" />
                      )}
                    </button>
                  </div>

                  {/* Phone with One-Click Copy */}
                  <div className="flex items-start justify-between gap-2.5 pb-3.5 border-b border-[#E2A03F]/15">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <FaPhone className="mt-1 shrink-0 text-[#E2A03F]" />
                      <div className="min-w-0">
                        <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E968A]">
                          Phone
                        </p>
                        <a
                          href="tel:+919078934709"
                          className="font-mono-tech font-medium text-[#F4EFE6] hover:text-[#E2A03F] transition-colors"
                        >
                          +91-9078934709
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={copyPhone}
                      aria-label="Copy phone number"
                      title="Copy phone number"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#E2A03F]/30 bg-[#100E12] text-[#C5BEB2] transition-colors hover:border-[#E2A03F] hover:text-[#F4EFE6]"
                    >
                      {copiedPhone ? (
                        <FaCheck className="text-xs text-[#7C9070]" />
                      ) : (
                        <FaCopy className="text-xs" />
                      )}
                    </button>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-2.5">
                    <FaMapMarkerAlt className="mt-1 shrink-0 text-[#E2A03F]" />
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#9E968A]">
                        Location
                      </p>
                      <p className="font-medium text-[#F4EFE6]">
                        Bengaluru, Karnataka, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2A03F]/15 grid grid-cols-1 xs:grid-cols-3 gap-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md bg-[#C83E2B] px-3 py-2 text-xs font-semibold text-[#F4EFE6] transition-colors hover:bg-[#B23322]"
                >
                  <FaDownload className="text-[11px] shrink-0" />
                  Resume
                </a>
                <a
                  href="https://github.com/prakashjenamathematics-prog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#E2A03F]/30 bg-[#100E12] px-3 py-2 text-xs font-semibold text-[#F4EFE6] transition-colors hover:border-[#E2A03F] hover:text-[#E2A03F]"
                >
                  <FaGithub className="shrink-0" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/prakash-jena90789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#E2A03F]/30 bg-[#100E12] px-3 py-2 text-xs font-semibold text-[#F4EFE6] transition-colors hover:border-[#E2A03F] hover:text-[#E2A03F]"
                >
                  <FaLinkedin className="shrink-0" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <form
              ref={form}
              onSubmit={sendEmail}
              className="loom-card min-w-0 lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between space-y-4 overflow-hidden"
            >
              <PasapalliCornerInlays />

              <div className="space-y-4 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block mb-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#E2A03F]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className="w-full min-h-[44px] rounded-md border border-[#E2A03F]/25 bg-[#100E12] px-3.5 py-2 text-sm text-[#F4EFE6] placeholder:text-[#7F776D] focus:border-[#E2A03F] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block mb-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#E2A03F]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] rounded-md border border-[#E2A03F]/25 bg-[#100E12] px-3.5 py-2 text-sm text-[#F4EFE6] placeholder:text-[#7F776D] focus:border-[#E2A03F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block mb-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#E2A03F]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="title"
                    required
                    placeholder="Role, project, or collaboration"
                    className="w-full min-h-[44px] rounded-md border border-[#E2A03F]/25 bg-[#100E12] px-3.5 py-2 text-sm text-[#F4EFE6] placeholder:text-[#7F776D] focus:border-[#E2A03F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block mb-1.5 font-mono-tech text-[11px] font-medium uppercase tracking-wider text-[#E2A03F]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Write your message..."
                    className="w-full rounded-md border border-[#E2A03F]/25 bg-[#100E12] px-3.5 py-2.5 text-sm text-[#F4EFE6] placeholder:text-[#7F776D] resize-none focus:border-[#E2A03F] focus:outline-none"
                  />
                </div>

                {status.message && (
                  <p
                    role="status"
                    className={`rounded-md border px-3.5 py-2.5 text-sm font-medium ${
                      status.type === "success"
                        ? "border-[#7C9070]/45 bg-[#7C9070]/15 text-[#DCE6D6]"
                        : "border-[#C83E2B]/50 bg-[#C83E2B]/15 text-[#F4EFE6]"
                    }`}
                  >
                    {status.message}
                  </p>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto min-h-[44px] rounded-md bg-[#C83E2B] px-7 py-2.5 text-sm font-semibold text-[#F4EFE6] transition-colors hover:bg-[#B23322] disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Authentic Sambalpuri Bandha Woven Footer */}
      <footer>
        <SambalpuriTopBorder flip />
        <div className="bg-[#100E12] border-t border-[#E2A03F]/20 text-[#C5BEB2] py-7">
          <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="font-serif text-sm font-bold text-[#F4EFE6]">
                Prakash Jena
              </span>
              <span className="text-[#9E968A]">·</span>
              <span className="font-odia text-sm text-[#E2A03F]">
                ପ୍ରକାଶ ଜେନା
              </span>
              <span className="text-[#9E968A]">
                · © 2026 · Odisha &amp; Bengaluru
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4EFE6] transition-colors"
              >
                Resume
              </a>
              <a
                href="https://github.com/prakashjenamathematics-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4EFE6] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/prakash-jena90789"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F4EFE6] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="#home"
                className="font-semibold text-[#E2A03F] hover:text-[#F4EFE6] transition-colors"
              >
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
