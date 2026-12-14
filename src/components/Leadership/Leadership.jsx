import { motion } from "framer-motion";
import {
  FaUsers,
  FaLightbulb,
  FaComments,
  FaBullseye,
} from "react-icons/fa";

const leadershipData = [
  {
    icon: FaUsers,
    title: "Team Collaboration",
    description:
      "Worked effectively with teams, contributing ideas, sharing knowledge, and ensuring successful project execution.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: FaLightbulb,
    title: "Initiative",
    description:
      "Took ownership of tasks, proposed innovative solutions, and continuously looked for opportunities to improve outcomes.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: FaComments,
    title: "Communication",
    description:
      "Maintained clear communication with teammates and mentors, encouraging collaboration and transparency.",
    color: "from-emerald-500 to-teal-500",
  },
  {
    icon: FaBullseye,
    title: "Problem Solving",
    description:
      "Applied analytical thinking and logical decision-making to overcome technical and organizational challenges.",
    color: "from-orange-500 to-red-500",
  },
];

export default function Leadership() {
  return (
    <section
      id="leadership"
      className="py-24 bg-gradient-to-b from-white via-slate-50 to-white"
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
            LEADERSHIP
          </span>

          <h2 className="mt-6 text-5xl font-extrabold text-slate-900">
            Leading Through
            <span className="text-blue-600"> Collaboration</span>
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg text-slate-600 leading-8">
            Leadership is about taking initiative, inspiring collaboration,
            solving challenges, and creating meaningful impact while working
            together toward shared goals.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {leadershipData.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  scale: 1.03,
                }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg hover:shadow-2xl transition-all duration-300">

                  {/* Top Gradient */}
                  <div className={`h-2 bg-gradient-to-r ${item.color}`}></div>

                  {/* Glow */}
                  <div
                    className={`absolute -top-20 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-r ${item.color} blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-20`}
                  ></div>

                  <div className="relative p-8">

                    {/* Icon */}
                    <div
                      className={`mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${item.color} text-white text-3xl shadow-lg`}
                    >
                      <Icon />
                    </div>

                    {/* Title */}
                    <h3 className="mt-6 text-xl font-bold text-center text-slate-900">
                      {item.title}
                    </h3>

                    {/* Divider */}
                    <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-blue-500"></div>

                    {/* Description */}
                    <p className="mt-5 text-center text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>

                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <blockquote className="text-2xl italic font-medium text-slate-700 max-w-4xl mx-auto">
            “Great software is built by great teams, and great teams are built
            through trust, collaboration, and continuous learning.”
          </blockquote>
        </motion.div>

      </div>
    </section>
  );
}