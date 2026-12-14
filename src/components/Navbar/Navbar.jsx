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
    <header className="sticky top-0 z-40 border-b border-[#E2A03F]/20 bg-[#100E12]/95">
      <div className="site-container">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Identity */}
          <a href="#home" className="flex items-center gap-2.5 group min-w-0">
            <BandhaBullet />
            <span className="font-serif text-base sm:text-lg font-bold tracking-tight text-[#F4EFE6] group-hover:text-[#E2A03F] transition-colors truncate">
              Prakash Jena
            </span>
            <span className="hidden sm:inline md:hidden xl:inline font-odia text-sm font-medium text-[#E2A03F] shrink-0">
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
                      ? "border-[#C83E2B] text-[#F4EFE6] font-semibold"
                      : "border-transparent text-[#C5BEB2] hover:text-[#E2A03F]"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}

            {/* 3D Interactive / Lite Toggle */}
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
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-tech text-[11px] font-medium whitespace-nowrap transition-colors ${
                is3DEnabled
                  ? "border-[#E2A03F]/50 bg-[#18151C] text-[#E2A03F] hover:border-[#E2A03F]"
                  : "border-[#E2A03F]/20 bg-[#18151C] text-[#C5BEB2] hover:border-[#E2A03F]/45 hover:text-[#F4EFE6]"
              } disabled:opacity-50`}
            >
              <FaCube className="text-[10px] shrink-0" />
              <span>{is3DEnabled ? "3D Interactive" : "Lite Mode"}</span>
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#C83E2B] px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-[#F4EFE6] transition-colors hover:bg-[#B23322]"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Controls: Quick 3D/Lite Toggle + Drawer Button */}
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
              className={`inline-flex h-10 items-center gap-1.5 rounded-md border px-2.5 font-mono-tech text-[11px] font-medium ${
                is3DEnabled
                  ? "border-[#E2A03F]/50 bg-[#18151C] text-[#E2A03F]"
                  : "border-[#E2A03F]/20 bg-[#18151C] text-[#C5BEB2]"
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#E2A03F]/30 bg-[#18151C] text-2xl text-[#F4EFE6]"
            >
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#E2A03F]/20 bg-[#141118] md:hidden shadow-xl">
          <nav className="site-container flex flex-col py-3">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center justify-between border-b border-[#E2A03F]/10 text-sm font-medium ${
                  activeSection === item.id
                    ? "text-[#E2A03F] font-semibold"
                    : "text-[#F4EFE6]"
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
              className="mt-3 mb-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#C83E2B] px-4 text-sm font-semibold text-[#F4EFE6]"
            >
              Download Resume (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
