import { useEffect, useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import profile from "../../assets/images/prakash.png";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Journey", href: "#journey" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Leadership", href: "#leadership" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <div className="h-11 w-11 overflow-hidden rounded-full shadow-lg">
  <img
    src={profile}
    alt="Prakash"
    className="h-full w-full object-contain bg-white"
  />
</div>

            <div>
              <h1 className="text-xl font-bold text-slate-900">
                Prakash Jena
              </h1>

              <p className="text-xs text-slate-500">
                Software Engineer
              </p>
            </div>
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="relative font-medium text-slate-700 transition hover:text-blue-600 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
              >
                {item.name}
              </a>
            ))}

            <a
  href="/resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-blue-600 px-6 py-3 font-medium text-white shadow-lg transition hover:bg-blue-700"
>
  Resume
</a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-3xl text-slate-800 lg:hidden"
          >
            {menuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="bg-white shadow-xl lg:hidden">
          <div className="flex flex-col gap-5 px-6 py-6">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-slate-700 hover:text-blue-600"
              >
                {item.name}
              </a>
            ))}

            <a
              href="/resume.pdf"
              className="rounded-lg bg-blue-600 py-3 text-center font-semibold text-white"
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}