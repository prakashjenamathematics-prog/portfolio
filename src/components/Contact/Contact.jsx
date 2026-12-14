import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  const form = useRef();

  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    setLoading(true);

    emailjs
      .sendForm(
        "service_l18hp4p",
        "template_q6o395s",
        form.current,
        "MlV7WsFPH5qjo0g1o"
      )
      .then(() => {
        alert("✅ Message Sent Successfully!");
        form.current.reset();
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        alert("❌ Failed to send message!");
        setLoading(false);
      });
    };

        return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-5 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold tracking-wider">
            CONTACT
          </span>

          <h2 className="mt-6 text-5xl font-bold text-slate-900">
            Let's Work Together
          </h2>

          <p className="mt-5 max-w-2xl mx-auto text-lg text-slate-600">
            I'm always open to discussing software engineering opportunities,
            internships, collaborations, and exciting projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >

            <div className="flex items-center gap-5 p-6 bg-white rounded-3xl shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-xl">
                <FaEnvelope />
              </div>

              <div>
                <h4 className="font-bold text-slate-900">Email</h4>
                <p className="text-slate-600">
                  prakashjena15042001@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-6 bg-white rounded-3xl shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-green-600 text-white flex items-center justify-center text-xl">
                <FaPhone />
              </div>

              <div>
                <h4 className="font-bold text-slate-900">Phone</h4>
                <p className="text-slate-600">
                  +91 9078934709
                </p>
              </div>
            </div>

            <div className="flex items-center gap-5 p-6 bg-white rounded-3xl shadow-lg">
              <div className="w-14 h-14 rounded-2xl bg-red-500 text-white flex items-center justify-center text-xl">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h4 className="font-bold text-slate-900">Location</h4>
                <p className="text-slate-600">
                  Bengaluru, Karnataka, India
                </p>
              </div>
            </div>

            <div className="flex gap-5 pt-6">

              <a
                href="https://github.com/prakashjenamathematics-prog"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center hover:scale-110 transition"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/prakash-jena-678819319"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center hover:scale-110 transition"
              >
                <FaLinkedin />
              </a>

            </div>

          </motion.div>
                    {/* Right Side */}

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl shadow-xl p-8 space-y-6"
          >

            <div>
              <label className="block mb-2 font-semibold text-slate-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-slate-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="Enter your email"
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-slate-700">
                Subject
              </label>

              <input
                type="text"
                name="title"
                required
                placeholder="Enter subject"
                className="w-full border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-semibold text-slate-700">
                Message
              </label>

              <textarea
                name="message"
                rows="6"
                required
                placeholder="Write your message..."
                className="w-full border rounded-xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-4 rounded-xl font-semibold transition duration-300"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

          </motion.form>

        </div>

      </div>

    </section>
  );
}  
