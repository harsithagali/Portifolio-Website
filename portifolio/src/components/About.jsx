function About() {
  return (
      <section id="about" className="py-20 px-6 bg-slate-950 text-white">      
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold mb-6">
          About Me
        </h2>

        <div className="p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl shadow-xl">

          <p className="text-slate-300 leading-relaxed text-lg">
            I’m a Python ful stack developer passionate about building modern,
            responsive, and visually appealing web applications using
            Python. I enjoy turning ideas into clean,
            functional UI experiences.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {["Python", "C", "JavaScript", "UI Design", "HTML"].map(
              (skill, index) => (
                <span
                  key={index}
                  className="px-4 py-2 rounded-full border border-cyan-500/30 text-cyan-400 text-sm"
                >
                  {skill}
                </span>
              )
            )}
          </div>

        </div>

      </div>

    </section>
  );
}

export default About;