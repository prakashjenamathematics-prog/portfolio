import {
  FaJava,
  FaPython,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaCode,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMysql,
  SiTensorflow,
  SiOpencv,
  SiScikitlearn,
} from "react-icons/si";

const categories = [
  {
    title: "Programming Languages",
    skills: [
      {
        name: "Java",
        icon: <FaJava />,
        color: "text-orange-500",
      },
      {
        name: "Python",
        icon: <FaPython />,
        color: "text-blue-500",
      },
      {
        name: "C Programming",
        icon: <FaCode />,
        color: "text-gray-700",
      },
    ],
  },

  {
    title: "Web Development",
    skills: [
      {
        name: "React",
        icon: <FaReact />,
        color: "text-cyan-500",
      },
      {
        name: "HTML5",
        icon: <FaHtml5 />,
        color: "text-orange-600",
      },
      {
        name: "CSS3",
        icon: <FaCss3Alt />,
        color: "text-blue-600",
      },
      {
        name: "JavaScript",
        icon: <FaJs />,
        color: "text-yellow-400",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss />,
        color: "text-sky-500",
      },
      {
        name: "Bootstrap",
        icon: <FaBootstrap />,
        color: "text-purple-600",
      },
    ],
  },

  {
    title: "AI & Machine Learning",
    skills: [
      {
        name: "TensorFlow",
        icon: <SiTensorflow />,
        color: "text-orange-500",
      },
      {
        name: "OpenCV",
        icon: <SiOpencv />,
        color: "text-green-600",
      },
      {
        name: "Scikit-Learn",
        icon: <SiScikitlearn />,
        color: "text-orange-400",
      },
    ],
  },

  {
    title: "Database & Tools",
    skills: [
      {
        name: "MySQL",
        icon: <SiMysql />,
        color: "text-blue-600",
      },
      {
        name: "Git",
        icon: <FaGitAlt />,
        color: "text-red-500",
      },
      {
        name: "GitHub",
        icon: <FaGithub />,
        color: "text-gray-800",
      },
      {
        name: "VS Code",
        icon: <FaCode />,
        color: "text-blue-500",
      },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}

        <div className="text-center mb-16">
          <p className="uppercase tracking-[6px] text-blue-600 font-semibold">
            My Skills
          </p>

          <h2 className="text-5xl font-bold text-slate-900 mt-4">
            Technologies I Work With
          </h2>

          <p className="mt-5 text-gray-600 max-w-3xl mx-auto leading-8">
            My technical toolkit includes programming languages,
            frameworks, AI technologies, databases and development tools
            used to build modern software applications.
          </p>
        </div>

        {/* Categories */}

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category) => (
            <div
              key={category.title}
              className="bg-white rounded-3xl border border-gray-200 shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-8">
                {category.title}
              </h3>

              <div className="grid sm:grid-cols-2 gap-5">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-gray-100 hover:bg-blue-50 transition-all duration-300"
                  >
                    <div className={`text-4xl ${skill.color}`}>
                      {skill.icon}
                    </div>

                    <div>
                      <h4 className="font-semibold text-slate-800">
                        {skill.name}
                      </h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}