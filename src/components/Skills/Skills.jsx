const skillRows = [
  {
    category: "Cloud Infrastructure & IaaS",
    details:
      "AWS / Azure Fundamentals (EC2 / VMs, VPC / VNet, Subnets, Security Groups / NSGs, IAM, Object Storage, Load Balancing, Auto Scaling), Terraform, Docker",
  },
  {
    category: "OS & Administration",
    details:
      "Linux (CLI, File Permissions, systemd, Process & Network Diagnostics with ss & curl), Nginx, Gunicorn, Windows Server Basics (Active Directory, GPO, PowerShell), Bash Scripting",
  },
  {
    category: "Networking & Core CS",
    details:
      "Computer Networks (TCP/IP, DNS, HTTP/HTTPS, Subnetting), Operating Systems, DBMS, Data Structures & Algorithms, Object-Oriented Programming",
  },
  {
    category: "Programming & Databases",
    details:
      "Python, Java, SQL, JavaScript, C, Dart · MySQL, MongoDB, SQLite",
  },
  {
    category: "Web, GIS & AI Tools",
    details:
      "REST APIs, Flask, FastAPI, React, Node.js, Express, Flutter, Leaflet & GeoJSON, TensorFlow, Keras, PyTorch, OpenCV, YOLOv11, XGBoost, FAISS, Git, GitHub, VS Code",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-8 md:gap-12">
          <div className="md:col-span-4">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1614]">
              Technical Skills
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#6e6359]">
              Core infrastructure, systems administration, networking,
              languages, and frameworks I work with.
            </p>
          </div>

          <div className="md:col-span-8">
            <dl className="divide-y divide-[#dfd6c5] border-t border-b border-[#dfd6c5]">
              {skillRows.map((row) => (
                <div
                  key={row.category}
                  className="py-4 grid sm:grid-cols-12 gap-2 sm:gap-5"
                >
                  <dt className="sm:col-span-4 text-sm font-bold text-[#1a1614]">
                    {row.category}
                  </dt>
                  <dd className="sm:col-span-8 text-sm leading-6 text-[#4a423b]">
                    {row.details}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
