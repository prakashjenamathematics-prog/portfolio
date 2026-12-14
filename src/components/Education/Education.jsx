import { FaGraduationCap, FaUniversity, FaSchool } from "react-icons/fa";
import { motion } from "framer-motion";

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institute: "Presidency University, Bengaluru",
    year: "2025 – Present",
    description:
      "Currently pursuing MCA with specialization in Software Development, Artificial Intelligence, Full Stack Development, and Machine Learning.",
    icon: <FaGraduationCap />,
    color: "bg-blue-600",
  },

  {
    degree: "Master of Science (M.Sc.) in Mathematics",
    institute: "Fakir Mohan University, Odisha",
    year: "2022 – 2024",
    description:
      "Completed postgraduate studies in Mathematics with strong analytical, statistical, and problem-solving skills.",
    icon: <FaUniversity />,
    color: "bg-emerald-600",
  },

  {
    degree: "Bachelor of Science (B.Sc.) in Mathematics",
    institute: "Baba Bhairabananda Autonomous Mahavidyalaya",
    year: "2019 – 2022",
    description:
      "Built a strong academic foundation in Mathematics, logical reasoning, and computational thinking.",
    icon: <FaUniversity />,
    color: "bg-purple-600",
  },

  {
    degree: "Higher Secondary (+2 Science)",
    institute: "CHSE, Odisha",
    year: "2017 – 2019",
    description:
      "Completed Higher Secondary Education with a Science background.",
    icon: <FaSchool />,
    color: "bg-orange-500",
  },

  {
    degree: "Matriculation (10th)",
    institute: "BSE, Odisha",
    year: "2017",
    description:
      "Successfully completed Secondary Education with excellent academic performance.",
    icon: <FaSchool />,
    color: "bg-red-500",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-blue-600 font-semibold">
            Education
          </p>

          <h2 className="text-5xl font-bold mt-4 text-slate-900">
            Academic Journey
          </h2>

          <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-8">
            My educational background has provided a strong foundation in
            Mathematics, Computer Applications, Artificial Intelligence,
            Software Engineering, and problem-solving.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}
          <div className="absolute left-6 top-0 h-full w-1 bg-blue-100"></div>

          {education.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="relative flex gap-8 mb-12"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 rounded-full ${item.color} flex items-center justify-center text-white text-xl z-10 shadow-lg`}
              >
                {item.icon}
              </div>

              {/* Card */}
              <div className="flex-1 bg-slate-50 rounded-3xl p-8 border border-slate-200 shadow-md hover:shadow-xl transition duration-300">
                <span className="text-blue-600 font-semibold">
                  {item.year}
                </span>

                <h3 className="text-2xl font-bold text-slate-900 mt-2">
                  {item.degree}
                </h3>

                <h4 className="text-lg text-slate-600 mt-1">
                  {item.institute}
                </h4>

                <p className="text-gray-600 mt-4 leading-7">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}