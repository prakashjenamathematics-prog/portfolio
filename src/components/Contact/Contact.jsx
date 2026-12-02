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
} from "react-icons/fa";

export default function Contact() {
  const form = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });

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
          message: "Message sent. I will get back to you shortly.",
        });
        form.current?.reset();
        setLoading(false);
      })
      .catch(() => {
        setStatus({
          type: "error",
          message:
            "Unable to send right now. Please email prakashjena.mathematics@gmail.com directly.",
        });
        setLoading(false);
      });
  };

  return (
    <>
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700">Contact</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Get in Touch
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Open to software engineering internships, full-stack roles, and
              AI/ML research collaborations.
            </p>
          </div>

          <div className="mt-10 grid lg:grid-cols-12 gap-8">
            {/* Contact Details */}
            <div className="lg:col-span-5 space-y-4">
              <a
                href="mailto:prakashjena.mathematics@gmail.com"
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-300 hover:bg-white"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-700 text-white">
                  <FaEnvelope />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Email
                  </p>
                  <p className="text-sm font-semibold text-slate-900 truncate">
                    prakashjena.mathematics@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+919078934709"
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 transition-colors hover:border-blue-300 hover:bg-white"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-white">
                  <FaPhone />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Phone
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    +91-9078934709
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-700 text-white">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-900">
                    Bengaluru, Karnataka, India
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://github.com/prakashjenamathematics-prog"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-900 hover:text-slate-900"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href="https://www.linkedin.com/in/prakash-jena90789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-700 hover:text-blue-700"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Message Form */}
            <form
              ref={form}
              onSubmit={sendEmail}
              className="lg:col-span-7 rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block mb-1.5 text-sm font-semibold text-slate-700"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block mb-1.5 text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block mb-1.5 text-sm font-semibold text-slate-700"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="title"
                  required
                  placeholder="Opportunity or collaboration"
                  className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block mb-1.5 text-sm font-semibold text-slate-700"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  required
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 resize-none focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-700/20"
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium ${
                    status.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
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
                className="w-full min-h-[46px] rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:bg-blue-400"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50 py-8">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-600">
          <p>© {new Date().getFullYear()} Prakash Jena. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700"
            >
              Resume
            </a>
            <a
              href="https://github.com/prakashjenamathematics-prog"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/prakash-jena90789"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700"
            >
              LinkedIn
            </a>
            <a href="#home" className="font-medium text-slate-800 hover:text-blue-700">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
