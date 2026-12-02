import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Work", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Teaching", href: "#experience" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#fbf8f1]/95 backdrop-blur-sm border-b border-[#dfd6c5]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Name + Authentic Odia Script */}
          <a href="#home" className="flex items-baseline gap-2.5 group">
            <span className="font-heading text-lg font-extrabold tracking-tight text-[#1a1614] group-hover:text-[#8c1d18] transition-colors">
              Prakash Jena
            </span>
            <span className="hidden sm:inline font-odia text-sm text-[#8c1d18]">
              ପ୍ରକାଶ ଜେନା
            </span>
          </a>

          {/* Plain Human Navigation */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 text-sm"
          >
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="font-medium text-[#4a423b] transition-colors hover:text-[#8c1d18]"
              >
                {item.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#8c1d18] underline decoration-[#b4691e] decoration-2 underline-offset-4 hover:text-[#1a1614]"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Button */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#dfd6c5] bg-white text-2xl text-[#1a1614] md:hidden"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-[#dfd6c5] bg-[#fbf8f1] md:hidden">
          <nav className="flex flex-col px-5 py-3">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center border-b border-[#ece5d7] text-sm font-medium text-[#1a1614]"
              >
                {item.name}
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
