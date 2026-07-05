import { useEffect, useRef, useState } from "react";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "A modern React + Tailwind portfolio with glassmorphism UI.",
    },
    {
      title: "Disk cleanup Recommender",
      desc: "Save memory by deleting the files usinf AI",
    },
     ];

  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-6 bg-slate-950 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        My Projects
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl 
            transition-all duration-700
            ${
              visible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
            style={{ transitionDelay: `${index * 150}ms` }}
          >
            <h3 className="text-xl font-semibold text-cyan-400">
              {project.title}
            </h3>

            <p className="mt-3 text-slate-300">
              {project.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;