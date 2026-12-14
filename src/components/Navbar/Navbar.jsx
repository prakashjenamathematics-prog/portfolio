import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { FaCube } from "react-icons/fa";
import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";
import { useThreeD } from "../../context/useThreeD";

const navLinks = [
  { name: "About", href: "#about", id: "about" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Teaching", href: "#experience", id: "experience" },
  { name: "Education", href: "#education", id: "education" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const { is3DEnabled, webglSupported, toggle3D } = useThreeD();

  useEffect(() => {
    const ids = ["home", ...navLinks.map((n) => n.id)];
    const nodes = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/85 bg-white/70 backdrop-blur-2xl saturate-180 shadow-[0_6px_24px_rgba(34,21,16,0.06)]">
      <div className="site-container">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Identity */}
          <a href="#home" className="flex items-center gap-2.5 group min-w-0">
            <BandhaBullet />
            <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#171312] group-hover:text-[#A8241C] transition-colors truncate">
              Prakash Jena
            </span>
            <span className="hidden sm:inline md:hidden xl:inline font-odia text-sm font-semibold text-[#A8241C] shrink-0">
              ପ୍ରକାଶ ଜେନା
            </span>
          </a>

          {/* Tablet & Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center md:gap-4 lg:gap-5 text-sm shrink-0"
          >
            {navLinks.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`py-1 font-medium whitespace-nowrap transition-colors border-b-2 ${
                    active
                      ? "border-[#A8241C] text-[#171312] font-semibold"
                      : "border-transparent text-[#4D443E] hover:text-[#A8241C]"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}

            {/* iPhone Frosted 3D Interactive / Lite Toggle */}
            <button
              type="button"
              onClick={toggle3D}
              disabled={!webglSupported}
              aria-pressed={is3DEnabled}
              title={
                webglSupported
                  ? "Toggle between 3D Interactive WebGL mode and Lite low-power mode"
                  : "WebGL unavailable on this device — Lite mode active"
              }
              className={`glass-pill inline-flex min-h-[34px] items-center gap-1.5 rounded-xl px-3 py-1 font-mono-tech text-[11px] font-semibold whitespace-nowrap transition-all ${
                is3DEnabled
                  ? "text-[#A8241C]"
                  : "text-[#5C534C] hover:text-[#171312]"
              } disabled:opacity-50`}
            >
              <FaCube className="text-[10px] shrink-0" />
              <span>{is3DEnabled ? "3D Interactive" : "Lite Mode"}</span>
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#A8241C] px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-white shadow-xs transition-colors hover:bg-[#8E1D17]"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden shrink-0">
            <button
              type="button"
              onClick={toggle3D}
              disabled={!webglSupported}
              aria-pressed={is3DEnabled}
              aria-label={
                is3DEnabled
                  ? "Switch to Lite mode"
                  : "Switch to 3D Interactive mode"
              }
              className={`glass-pill inline-flex h-10 items-center gap-1.5 rounded-xl px-2.5 font-mono-tech text-[11px] font-semibold ${
                is3DEnabled ? "text-[#A8241C]" : "text-[#5C534C]"
              } disabled:opacity-50`}
            >
              <FaCube className="text-[10px]" />
              <span>{is3DEnabled ? "3D" : "Lite"}</span>
            </button>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="glass-pill inline-flex h-11 w-11 items-center justify-center rounded-xl text-2xl text-[#171312]"
            >
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>
      </div>

      {/* Frosted Glass Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-white/80 bg-white/88 backdrop-blur-2xl md:hidden shadow-xl">
          <nav className="site-container flex flex-col py-3">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center justify-between border-b border-[#C78A2B]/15 text-sm font-medium ${
                  activeSection === item.id
                    ? "text-[#A8241C] font-semibold"
                    : "text-[#171312]"
                }`}
              >
                <span>{item.name}</span>
                {activeSection === item.id && <BandhaBullet />}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-3 mb-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[#A8241C] px-4 text-sm font-semibold text-white"
            >
              Download Resume (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
