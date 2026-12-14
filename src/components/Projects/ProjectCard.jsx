import {
  MdOutlineSmartToy,
  MdOutlineSmokeFree,
  MdOutlineEnergySavingsLeaf,
  MdBloodtype,
  MdHomeWork,
  MdOutlineWbSunny,
  MdRoute,
  MdAccountBalanceWallet,
} from "react-icons/md";

export default function ProjectCard({ project }) {
  const getIcon = (title) => {
    switch (title) {
      case "VisionOS-AI":
        return <MdOutlineSmartToy className="text-5xl text-blue-600" />;

      case "Cigarette Violation Detection in Restricted Areas":
        return <MdOutlineSmokeFree className="text-5xl text-red-600" />;

      case "AI Leaf Disease Prediction":
        return (
          <MdOutlineEnergySavingsLeaf className="text-5xl text-green-600" />
        );

      case "Blood Bank Management System":
        return <MdBloodtype className="text-5xl text-red-500" />;

      case "Smart Hostel Management System":
        return <MdHomeWork className="text-5xl text-indigo-600" />;

      case "Weather Web Application":
        return <MdOutlineWbSunny className="text-5xl text-yellow-500" />;

      case "Pathfinder Visualizer":
        return <MdRoute className="text-5xl text-purple-600" />;

      case "MoneyMap":
        return (
          <MdAccountBalanceWallet className="text-5xl text-emerald-600" />
        );

      default:
        return <MdOutlineSmartToy className="text-5xl text-blue-600" />;
    }
  };

  return (
    <div className="h-full flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl">

      {/* Header */}
      <div className="flex items-start justify-between">

        <div>{getIcon(project.title)}</div>

        <div className="flex flex-col items-end gap-2">

          {project.title ===
            "Cigarette Violation Detection in Restricted Areas" && (
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-bold text-red-600">
              🔥 AI Project
            </span>
          )}

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${
              project.status === "Ongoing"
                ? "bg-amber-500"
                : "bg-emerald-600"
            }`}
          >
            {project.status}
          </span>

        </div>

      </div>

      {/* Title */}
      <h3 className="mt-5 text-xl font-bold text-slate-900">
        {project.title}
      </h3>

      {/* Description */}
      <p className="mt-3 flex-grow text-sm leading-6 text-gray-600">
        {project.description}
      </p>

      {/* Technologies */}
      <div className="mt-5 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700"
          >
            {tech}
          </span>
        ))}
      </div>

    </div>
  );
}