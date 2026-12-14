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
} from "../Sambalpuri/SambalpuriMotifs";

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
              <h2 className="fluid-h2 font-bold text-[#1a1614]">
                Get in Touch
              </h2>
            </div>
            <p className="mt-2.5 prose-justify text-sm sm:text-[15px] leading-6 text-[#4a423b]">
              Open to Java &amp; Python Backend, Full-Stack Development, Applied
              AI, and Cloud Infrastructure roles, internships, and collaborative
              technical projects.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Dark Charcoal Handloom Contact Card */}
            <div className="min-w-0 lg:col-span-5 rounded-xl border border-[#2d2622] bg-[#1a1614] text-[#fbf8f1] p-5 sm:p-7 flex flex-col justify-between shadow-sm">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#d49b42]">
                  Direct Details
                </p>
                <h3 className="mt-2 text-lg sm:text-xl font-bold text-[#fbf8f1]">
                  Prakash Jena
                </h3>
                <p className="mt-2 prose-justify text-xs sm:text-sm leading-6 text-[#dfd6c5]">
                  Feel free to reach out directly by email or phone, review my
                  uploaded resume, or explore my code repositories on GitHub.
                </p>

                <div className="mt-5 space-y-3.5 text-xs sm:text-sm">
                  <div className="flex items-start justify-between gap-2.5 pb-3 border-b border-[#2e2723]">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <FaEnvelope className="mt-1 shrink-0 text-[#d49b42]" />
                      <div className="min-w-0">
                        <p className="text-[10px] sm:text-[11px] uppercase tracking-wide text-[#a89e92]">
                          Email
                        </p>
                        <a
                          href="mailto:prakashjena.mathematics@gmail.com"
                          className="block font-medium text-[#fbf8f1] break-all hover:text-[#d49b42]"
                        >
                          prakashjena.mathematics@gmail.com
                        </a>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#3a312c] bg-[#26201d] text-[#dfd6c5] hover:border-[#d49b42] hover:text-white"
                    >
                      {copied ? (
                        <FaCheck className="text-xs text-[#d49b42]" />
                      ) : (
                        <FaCopy className="text-xs" />
                      )}
                    </button>
                  </div>

                  <div className="flex items-start gap-2.5 pb-3 border-b border-[#2e2723]">
                    <FaPhone className="mt-1 shrink-0 text-[#d49b42]" />
                    <div>
                      <p className="text-[10px] sm:text-[11px] uppercase tracking-wide text-[#a89e92]">
                        Phone
                      </p>
                      <a
                        href="tel:+919078934709"
                        className="font-medium text-[#fbf8f1] hover:text-[#d49b42]"
                      >
                        +91-9078934709
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <FaMapMarkerAlt className="mt-1 shrink-0 text-[#d49b42]" />
                    <div>
                      <p className="text-[10px] sm:text-[11px] uppercase tracking-wide text-[#a89e92]">
                        Location
                      </p>
                      <p className="font-medium text-[#fbf8f1]">
                        Bengaluru, Karnataka, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#2e2723] grid grid-cols-1 xs:grid-cols-3 sm:grid-cols-3 gap-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md bg-[#8c1d18] px-3 py-2 text-xs font-semibold text-[#fbf8f1] transition-colors hover:bg-[#a5231d]"
                >
                  <FaDownload className="text-[11px] shrink-0" />
                  Resume
                </a>
                <a
                  href="https://github.com/prakashjenamathematics-prog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#3a312c] bg-[#26201d] px-3 py-2 text-xs font-semibold text-[#fbf8f1] transition-colors hover:border-[#d49b42]"
                >
                  <FaGithub className="shrink-0" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/prakash-jena90789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#3a312c] bg-[#26201d] px-3 py-2 text-xs font-semibold text-[#fbf8f1] transition-colors hover:border-[#d49b42]"
                >
                  <FaLinkedin className="shrink-0" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Clean White Message Form */}
            <form
              ref={form}
              onSubmit={sendEmail}
              className="min-w-0 lg:col-span-7 loom-card p-5 sm:p-7 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#4a423b]"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      className="w-full min-h-[44px] rounded-md border border-[#d4cab7] bg-[#fbf8f1] px-3.5 py-2 text-sm text-[#1a1614] placeholder:text-[#9c9184] focus:border-[#8c1d18] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#4a423b]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      placeholder="you@example.com"
                      className="w-full min-h-[44px] rounded-md border border-[#d4cab7] bg-[#fbf8f1] px-3.5 py-2 text-sm text-[#1a1614] placeholder:text-[#9c9184] focus:border-[#8c1d18] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#4a423b]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="title"
                    required
                    placeholder="Role, project, or collaboration"
                    className="w-full min-h-[44px] rounded-md border border-[#d4cab7] bg-[#fbf8f1] px-3.5 py-2 text-sm text-[#1a1614] placeholder:text-[#9c9184] focus:border-[#8c1d18] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#4a423b]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    required
                    placeholder="Write your message..."
                    className="w-full rounded-md border border-[#d4cab7] bg-[#fbf8f1] px-3.5 py-2.5 text-sm text-[#1a1614] placeholder:text-[#9c9184] resize-none focus:border-[#8c1d18] focus:bg-white focus:outline-none"
                  />
                </div>

                {status.message && (
                  <p
                    role="status"
                    className={`rounded-md border px-3.5 py-2.5 text-sm font-medium ${
                      status.type === "success"
                        ? "border-[#14532d]/30 bg-[#f0fdf4] text-[#14532d]"
                        : "border-[#8c1d18]/30 bg-[#fef2f2] text-[#8c1d18]"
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
                  className="w-full sm:w-auto min-h-[44px] rounded-md bg-[#8c1d18] px-7 py-2.5 text-sm font-semibold text-[#fbf8f1] transition-colors hover:bg-[#701612] disabled:opacity-60"
                >
                  {loading ? "Sending..." : "Send Message"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Authentic Sambalpuri Aanchal Footer */}
      <footer>
        <SambalpuriTopBorder flip />
        <div className="bg-[#1a1614] text-[#dfd6c5] py-7">
          <div className="site-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <span className="font-heading text-sm font-bold text-[#fbf8f1]">
                Prakash Jena
              </span>
              <span className="font-odia text-sm text-[#d49b42]">
                ପ୍ରକାଶ ଜେନା
              </span>
              <span className="text-[#9c9184]">
                · © {new Date().getFullYear()} · Odisha &amp; Bengaluru
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#fbf8f1]"
              >
                Resume
              </a>
              <a
                href="https://github.com/prakashjenamathematics-prog"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#fbf8f1]"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/prakash-jena90789"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#fbf8f1]"
              >
                LinkedIn
              </a>
              <a
                href="#home"
                className="font-semibold text-[#d49b42] hover:text-[#fbf8f1]"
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
