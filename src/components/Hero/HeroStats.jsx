import {
  FaLaptopCode,
  FaChalkboardTeacher,
  FaAward,
  FaGraduationCap,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaLaptopCode />,
    value: "9",
    label: "Projects & Research",
  },
  {
    icon: <FaChalkboardTeacher />,
    value: "1 Yr",
    label: "Assistant Professor",
  },
  {
    icon: <FaAward />,
    value: "2",
    label: "State-Level Awards",
  },
  {
    icon: <FaGraduationCap />,
    value: "MCA",
    label: "M.Sc. Mathematics",
  },
];

export default function HeroStats() {
  return (
    <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 shadow-xs"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-lg text-blue-700">
            {item.icon}
          </div>
          <div className="min-w-0">
            <p className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
              {item.value}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 truncate">
              {item.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
