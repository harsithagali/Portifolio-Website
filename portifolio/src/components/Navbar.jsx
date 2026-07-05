import { useEffect, useState } from "react";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);

      const sections = ["home", "projects", "about"];
      let current = "home";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
      });

      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const linkClass = (id) =>
    `cursor-pointer transition ${
      active === id ? "text-cyan-400" : "text-slate-300 hover:text-cyan-400"
    }`;

  const handleClick = () => setOpen(false);

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 px-6 py-4 
      ${
        scrolled
          ? "bg-slate-950/70 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        <h1 className="text-xl font-bold text-cyan-400">
          GH.dev
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          <li className={linkClass("home")}>
            <a href="#home">Home</a>
          </li>
          <li className={linkClass("projects")}>
            <a href="#projects">Projects</a>
          </li>
          <li className={linkClass("about")}>
            <a href="#about">About</a>
          </li>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-slate-300 text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 px-6 py-4 bg-slate-900/90 backdrop-blur-md rounded-xl border border-white/10">
          <div className="flex flex-col gap-4">

            <a href="#home" onClick={handleClick} className={linkClass("home")}>
              Home
            </a>

            <a href="#projects" onClick={handleClick} className={linkClass("projects")}>
              Projects
            </a>

            <a href="#about" onClick={handleClick} className={linkClass("about")}>
              About
            </a>

          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;