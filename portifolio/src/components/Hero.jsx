import { useEffect, useState } from "react";

function Hero() {
  const fullText = "Harsitha";
  const [typedText, setTypedText] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 120);

      return () => clearTimeout(timeout);
    }
  }, [index]);

  return (
    <section id="home" className="min-h-screen pt-24 flex items-center justify-center bg-slate-950 text-white px-6 relative overflow-hidden">

      {/* 🌈 Background glow blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500 rounded-full blur-[120px] opacity-30"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full blur-[120px] opacity-30"></div>

      {/* 🪟 Glass card */}
      <div className="relative z-10 text-center max-w-3xl p-10 rounded-2xl border border-white/10 
      bg-white/5 backdrop-blur-xl shadow-2xl animate-[fadeUp_0.8s_ease-out]">

        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          Hi, I’m <span className="text-cyan-400">{typedText}</span>
        </h1>

        <p className="mt-6 text-lg text-slate-300">
          I build modern, fast, and beautiful web applications using pyhton.
        </p>

        <div className="mt-8 flex gap-4 justify-center">
          <button className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-xl font-medium transition">
            View Work
          </button>

          <button className="px-6 py-3 border border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 rounded-xl font-medium transition">
            Contact Me
          </button>
        </div>

      </div>

    </section>
  );
}

export default Hero;