import {
  FaCloud,
  FaTerminal,
  FaServer,
  FaChalkboardTeacher,
} from "react-icons/fa";

const pillars = [
  {
    icon: <FaCloud />,
    title: "Cloud Infrastructure",
    caption: "Multi-AZ AWS VPCs, subnets, IAM, ALB, Auto Scaling & Terraform.",
  },
  {
    icon: <FaTerminal />,
    title: "Linux & Diagnostics",
    caption: "Ubuntu, systemd, Nginx, Bash, ss, curl, and Windows Server basics.",
  },
  {
    icon: <FaServer />,
    title: "Backend & Databases",
    caption: "Python, Java, Flask, REST APIs, MySQL, MongoDB, and React.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Mathematics & Clarity",
    caption: "M.Sc. Mathematics & B.Tech. instruction at KGITIM, Odisha.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white border-b border-[#e2dfd6]">
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Editorial Bio */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#14532d]">
              01 / Profile
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-slate-900">
              Engineering Systems With Mathematical Rigor
            </h2>

            <p className="mt-5 text-base text-slate-600 leading-7">
              I am an MCA candidate at Presidency University, Bengaluru, with a
              strong foundation in Cloud Infrastructure fundamentals, Operating
              Systems, Computer Networks, Python, and Java. I design backend
              REST APIs, model relational databases, and deploy production
              services in Linux environments.
            </p>

            <p className="mt-4 text-base text-slate-600 leading-7">
              Combining an M.Sc. in Mathematics with university teaching
              experience as an Assistant Professor at KGITIM, Odisha, I focus on
              analyzing system performance, documenting architecture cleanly,
              and shipping dependable software with cross-functional teams.
            </p>
          </div>

          {/* Four Structured Pillars */}
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            {pillars.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#e5e2da] bg-[#f6f5f0] p-5 transition-colors hover:border-[#14532d]/40 hover:bg-white"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#e5e2da] text-[#14532d]">
                  {item.icon}
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-6">
                  {item.caption}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
