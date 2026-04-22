export function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-24 w-full">
        <div className="flex flex-col items-center md:items-start">
          {/* Text content */}
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div>
              <p className="text-sm font-medium tracking-widest uppercase text-primary mb-3">
                Economics · Northeastern University
              </p>
              <h1 className="text-5xl sm:text-6xl tracking-tight text-gray-900 dark:text-slate-100 leading-none">
                Rebecca
                <br />
                Milde
              </h1>
            </div>

            <p className="text-lg text-gray-600 dark:text-slate-400 max-w-prose leading-relaxed">
              Economist-in-training with a focus on{" "}
              <span className="text-gray-900 dark:text-slate-200 font-medium">
                labor economics
              </span>
              , exploring how{" "}
              <span className="text-gray-900 dark:text-slate-200 font-medium">
                inequality
              </span>{" "}
              and the transition to{" "}
              <span className="text-gray-900 dark:text-slate-200 font-medium">
                green jobs
              </span>{" "}
              reshape workers and communities. I apply data science methods to
              economic questions that matter.
            </p>

            <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-md bg-primary text-white text-sm font-medium hover:bg-primary-hover transition-colors"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-md border border-gray-300 dark:border-slate-600 text-sm font-medium text-gray-700 dark:text-slate-300 hover:border-accent hover:text-accent transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
