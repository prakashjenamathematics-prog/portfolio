import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import profile from "../../assets/images/prakash-profile.jpg";

const navLinks = [
  { name: "About", href: "#about", id: "about" },
  { name: "Projects", href: "#projects", id: "projects" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Experience", href: "#experience", id: "experience" },
  { name: "Education", href: "#education", id: "education" },
  { name: "Contact", href: "#contact", id: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const total =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setScrollProgress(Math.min(100, Math.max(0, (y / total) * 100)));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", ...navLinks.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-200 ${
        scrolled
          ? "bg-[#f6f5f0]/95 backdrop-blur-md border-b border-[#e2dfd6]"
          : "bg-[#f6f5f0]/85 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between">
          {/* Identity */}
          <a
            href="#home"
            className="flex items-center gap-3 focus:outline-none group"
          >
            <div className="h-10 w-10 overflow-hidden rounded-xl border border-[#d6d3c9] bg-white shadow-2xs">
              <img
                src={profile}
                alt="Prakash Jena"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <span className="block font-display text-base font-bold text-slate-900 leading-tight group-hover:text-[#14532d] transition-colors">
                Prakash Jena
              </span>
              <span className="block font-mono text-[11px] text-slate-500">
                Cloud · Linux · Full-Stack
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1 rounded-xl border border-[#e5e2da] bg-white px-2 py-1.5"
          >
            {navLinks.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-[#14532d] text-white"
                      : "text-slate-600 hover:bg-[#f6f5f0] hover:text-slate-900"
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </nav>

          {/* Desktop Resume Link */}
          <div className="hidden lg:flex items-center">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center rounded-xl border border-[#14532d] bg-white px-4 py-2 text-sm font-semibold text-[#14532d] transition-colors hover:bg-[#14532d] hover:text-white"
            >
              Resume
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#dedad0] bg-white text-2xl text-slate-900 lg:hidden"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[#14532d] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="border-b border-[#e2dfd6] bg-white lg:hidden">
          <nav className="flex flex-col gap-1 px-5 py-4">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                  activeId === item.id
                    ? "bg-[#f0fdf4] text-[#14532d] font-semibold"
                    : "text-slate-700 hover:bg-[#f6f5f0]"
                }`}
              >
                {item.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-xl bg-[#14532d] px-4 text-sm font-semibold text-white hover:bg-[#166534]"
            >
              View Resume
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
