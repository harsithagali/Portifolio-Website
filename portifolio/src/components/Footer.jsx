function Footer() {
  return (
    <footer className="py-10 px-6 bg-slate-950 text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto text-center">

        <h3 className="text-xl font-semibold text-cyan-400">
          Your Name
        </h3>

        <p className="mt-3 text-slate-400">
          Built with React & Tailwind CSS
        </p>

        <div className="mt-6 flex justify-center gap-6 text-slate-400">
          <a className="hover:text-cyan-400 transition cursor-pointer">
            GitHub
          </a>
          <a className="hover:text-cyan-400 transition cursor-pointer">
            LinkedIn
          </a>
          <a className="hover:text-cyan-400 transition cursor-pointer">
            Twitter
          </a>
        </div>

        <p className="mt-8 text-sm text-slate-500">
          © {new Date().getFullYear()} All rights reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;