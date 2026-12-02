import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { SambalpuriTopBorder } from "../Sambalpuri/SambalpuriMotifs";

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
          message: "Thank you — your message has been sent.",
        });
        form.current?.reset();
        setLoading(false);
      })
      .catch(() => {
        setStatus({
          type: "error",
          message:
            "Could not send right now. Please write directly to prakashjena.mathematics@gmail.com.",
        });
        setLoading(false);
      });
  };

  return (
    <>
      <section id="contact" className="py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="grid md:grid-cols-12 gap-10 md:gap-12">
            {/* Direct Contact Info */}
            <div className="md:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
                Contact
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#4a423b]">
                Open to Cloud Infrastructure, Linux, Backend, and Full-Stack
                roles, internships, or collaborative engineering projects.
              </p>

              <dl className="mt-7 space-y-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#8c1d18]">
                    Email
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href="mailto:prakashjena.mathematics@gmail.com"
                      className="font-medium text-[#1a1614] underline decoration-[#c7bba6] underline-offset-4 hover:text-[#8c1d18]"
                    >
                      prakashjena.mathematics@gmail.com
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#8c1d18]">
                    Phone
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href="tel:+919078934709"
                      className="font-medium text-[#1a1614] hover:text-[#8c1d18]"
                    >
                      +91-9078934709
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#8c1d18]">
                    Location
                  </dt>
                  <dd className="mt-0.5 text-[#4a423b]">
                    Bengaluru, Karnataka, India
                  </dd>
                </div>

                <div className="pt-2 flex flex-wrap gap-5 font-semibold">
                  <a
                    href="https://github.com/prakashjenamathematics-prog"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1a1614] underline decoration-[#c7bba6] underline-offset-4 hover:text-[#8c1d18]"
                  >
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/prakash-jena90789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1a1614] underline decoration-[#c7bba6] underline-offset-4 hover:text-[#8c1d18]"
                  >
                    LinkedIn
                  </a>
                  <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#8c1d18] underline decoration-[#b4691e] underline-offset-4 hover:text-[#1a1614]"
                  >
                    Resume (PDF)
                  </a>
                </div>
              </dl>
            </div>

            {/* Clean Understated Form */}
            <form
              ref={form}
              onSubmit={sendEmail}
              className="md:col-span-7 rounded-sm border border-[#dfd6c5] bg-white p-6 sm:p-8 space-y-4"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#4a423b]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full min-h-[44px] rounded-sm border border-[#d4cab7] bg-[#fbf8f1] px-3.5 py-2 text-sm text-[#1a1614] placeholder:text-[#9c9184] focus:border-[#8c1d18] focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block mb-1.5 text-xs font-semibold uppercase tracking-wide text-[#4a423b]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] rounded-sm border border-[#d4cab7] bg-[#fbf8f1] px-3.5 py-2 text-sm text-[#1a1614] placeholder:text-[#9c9184] focus:border-[#8c1d18] focus:bg-white focus:outline-none"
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
                  placeholder="Role or project inquiry"
                  className="w-full min-h-[44px] rounded-sm border border-[#d4cab7] bg-[#fbf8f1] px-3.5 py-2 text-sm text-[#1a1614] placeholder:text-[#9c9184] focus:border-[#8c1d18] focus:bg-white focus:outline-none"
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
                  className="w-full rounded-sm border border-[#d4cab7] bg-[#fbf8f1] px-3.5 py-2.5 text-sm text-[#1a1614] placeholder:text-[#9c9184] resize-none focus:border-[#8c1d18] focus:bg-white focus:outline-none"
                />
              </div>

              {status.message && (
                <p
                  role="status"
                  className={`rounded-sm border px-3.5 py-2.5 text-sm font-medium ${
                    status.type === "success"
                      ? "border-[#14532d]/30 bg-[#f0fdf4] text-[#14532d]"
                      : "border-[#8c1d18]/30 bg-[#fef2f2] text-[#8c1d18]"
                  }`}
                >
                  {status.message}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="min-h-[44px] rounded-sm bg-[#8c1d18] px-6 py-2.5 text-sm font-semibold text-[#fbf8f1] transition-colors hover:bg-[#701612] disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Authentic Sambalpuri Aanchal Footer */}
      <footer>
        <SambalpuriTopBorder flip />
        <div className="bg-[#1a1614] text-[#dfd6c5] py-8">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-heading text-sm font-bold text-[#fbf8f1]">
                Prakash Jena
              </span>
              <span className="font-odia text-sm text-[#e2a754]">
                ପ୍ରକାଶ ଜେନା
              </span>
              <span className="text-[#9c9184]">· Odisha &amp; Bengaluru</span>
            </div>

            <div className="flex items-center gap-5">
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
              <a href="#home" className="text-[#e2a754] hover:text-[#fbf8f1]">
                Top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
