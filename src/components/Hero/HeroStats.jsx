import { FaLaptopCode, FaAward, FaUsers, FaGraduationCap } from "react-icons/fa";

const stats = [
  {
    icon: <FaLaptopCode />,
    number: "5+",
    title: "Projects",
  },
  {
    icon: <FaAward />,
    number: "2",
    title: "State Awards",
  },
  {
    icon: <FaUsers />,
    number: "5+",
    title: "Years Leadership",
  },
  {
    icon: <FaGraduationCap />,
    number: "MCA",
    title: "Student",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-lg p-6 text-center hover:shadow-2xl hover:-translate-y-2 transition duration-300"
        >
          <div className="text-4xl text-blue-600 mb-4 flex justify-center">
            {item.icon}
          </div>

          <h2 className="text-3xl font-bold text-slate-900">
            {item.number}
          </h2>

          <p className="text-gray-500 mt-2">{item.title}</p>
        </div>
      ))}
    </div>
  );
}