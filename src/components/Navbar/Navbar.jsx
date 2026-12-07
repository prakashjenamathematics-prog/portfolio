import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { BandhaBullet } from "../Sambalpuri/SambalpuriMotifs";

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
    <header className="sticky top-0 z-40 bg-[#fbf8f1]/95 backdrop-blur-sm border-b border-[#dfd6c5]">
      <div className="site-container">
        <div className="flex h-15 sm:h-16 items-center justify-between gap-3">
          {/* Identity */}
          <a href="#home" className="flex items-center gap-2 group min-w-0">
            <BandhaBullet />
            <span className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-[#1a1614] group-hover:text-[#8c1d18] transition-colors truncate">
              Prakash Jena
            </span>
            <span className="hidden sm:inline md:hidden lg:inline font-odia text-sm font-medium text-[#8c1d18] shrink-0">
              ପ୍ରକାଶ ଜେନା
            </span>
          </a>

          {/* Tablet & Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center md:gap-4 lg:gap-6 text-sm shrink-0"
          >
            {navLinks.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`py-1 font-medium whitespace-nowrap transition-colors border-b-2 ${
                    active
                      ? "border-[#8c1d18] text-[#1a1614] font-semibold"
                      : "border-transparent text-[#4a423b] hover:text-[#8c1d18]"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-[#8c1d18] bg-white px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap text-[#8c1d18] transition-colors hover:bg-[#8c1d18] hover:text-[#fbf8f1]"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-[#dfd6c5] bg-white text-2xl text-[#1a1614] md:hidden"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-t border-[#dfd6c5] bg-[#fbf8f1] md:hidden shadow-md">
          <nav className="site-container flex flex-col py-3">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center justify-between border-b border-[#ece5d7] text-sm font-medium ${
                  activeSection === item.id
                    ? "text-[#8c1d18] font-semibold"
                    : "text-[#1a1614]"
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
              className="mt-3 mb-2 flex min-h-[44px] items-center justify-center rounded-md bg-[#8c1d18] px-4 text-sm font-semibold text-[#fbf8f1]"
            >
              Open Resume (PDF)
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
