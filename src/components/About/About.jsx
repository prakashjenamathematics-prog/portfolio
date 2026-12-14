import {
  FaJava,
  FaPython,
  FaBrain,
  FaUsers,
} from "react-icons/fa";

export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Section Heading */}

        <div className="text-center mb-16">

          <p className="text-blue-600 font-semibold uppercase tracking-widest">
            About Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4">
            Transforming Ideas into
            <span className="text-blue-600"> Intelligent Software</span>
          </h2>

          <p className="max-w-3xl mx-auto mt-6 text-gray-600 leading-8">
            I am an MCA student at Presidency University, Bengaluru,
            passionate about Software Engineering, Java Development,
            and Artificial Intelligence. My journey from Mathematics
            to Computer Applications has strengthened my analytical
            thinking and problem-solving skills.
          </p>

        </div>

        {/* Content */}

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left */}

          <div>

            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              My Journey
            </h3>

            <p className="text-gray-600 leading-8 mb-6">
              I enjoy solving real-world problems using technology.
              Through academic projects, leadership roles, and
              continuous learning, I have developed practical
              experience in Java, Python, AI & Machine Learning,
              and Software Development.
            </p>

            <p className="text-gray-600 leading-8">
              Along with technical skills, my experience as an NSS
              Volunteer and NGO District Coordinator has strengthened
              my leadership, teamwork, communication, and social
              responsibility.
            </p>

          </div>

          {/* Right */}

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-blue-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition">

              <FaJava className="text-5xl text-blue-600 mb-5" />

              <h4 className="font-bold text-xl mb-2">
                Java
              </h4>

              <p className="text-gray-600">
                Object-Oriented Programming &
                Application Development
              </p>

            </div>

            <div className="bg-blue-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition">

              <FaPython className="text-5xl text-blue-600 mb-5" />

              <h4 className="font-bold text-xl mb-2">
                Python
              </h4>

              <p className="text-gray-600">
                AI, Machine Learning &
                Backend Programming
              </p>

            </div>

            <div className="bg-blue-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition">

              <FaBrain className="text-5xl text-blue-600 mb-5" />

              <h4 className="font-bold text-xl mb-2">
                AI & ML
              </h4>

              <p className="text-gray-600">
                Intelligent software solutions
                using Machine Learning.
              </p>

            </div>

            <div className="bg-blue-50 rounded-2xl p-8 shadow-md hover:shadow-xl transition">

              <FaUsers className="text-5xl text-blue-600 mb-5" />

              <h4 className="font-bold text-xl mb-2">
                Leadership
              </h4>

              <p className="text-gray-600">
                NSS Volunteer &
                NGO District Coordinator.
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}