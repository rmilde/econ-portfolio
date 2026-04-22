const projects = [
  {
    title: "Random Forest vs. OLS: California Housing",
    description:
      "Compared Decision Tree, Ridge, and Random Forest on 20,640 California housing observations. RF achieved R² = 0.83, beating Ridge by 24 points. Extracted feature importance.",
    tags: ["Python", "scikit-learn", "matplotlib"],
    github:
      "https://github.com/rmilde/ECON5200-Applied-Data-Analytics-in-Econ/tree/main/Lab%2019",
  },
  {
    title: "NY Fed Yield Curve Recession Model Replication",
    description:
      "Replicated the Federal Reserve Bank of New York's yield curve–based recession probability model using a logistic regression framework to forecast NBER recessions 12 months ahead.",
    tags: ["Python", "scikit-learn", "Plotly"],
    github:
      "https://github.com/rmilde/ECON5200-Applied-Data-Analytics-in-Econ/tree/main/Lab_17",
  },
  {
    title: "Forecasting CPI with Prophet and ARIMA",
    description:
      "Forecasted CPI inflation using Prophet and ARIMA. Prophet captured the COVID structural break that ARIMA missed. MASE = 0.72, beating the naive benchmark.",
    tags: ["Python", "Prophet", "statsmodels", "pandas"],
    github:
      "https://github.com/rmilde/ECON5200-Applied-Data-Analytics-in-Econ/tree/main/Lab%2021",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader
          label="Work"
          title="Projects"
          subtitle="Data science applied to economic questions."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  title,
  description,
  tags,
  github,
}: (typeof projects)[number]) {
  return (
    <div className="group flex flex-col rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-6 hover:border-primary dark:hover:border-primary transition-colors">
      <h3 className="font-semibold text-gray-900 dark:text-slate-100 mb-3">
        {title}
      </h3>
      <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed flex-1">
        {description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-1 rounded-full bg-primary-subtle text-primary font-medium"
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href={github}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-gray-400 dark:text-slate-500 hover:text-primary transition-colors"
        target="_blank"
        rel="noopener noreferrer"
      >
        <GitHubIcon />
        View on GitHub
      </a>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function SectionHeader({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
        {label}
      </p>
      <h2 className="text-3xl text-gray-900 dark:text-slate-100">{title}</h2>
      <p className="mt-2 text-gray-500 dark:text-slate-400">{subtitle}</p>
    </div>
  );
}
