const skills = [
  {
    category: "Languages",
    items: [
      { name: "Python", icon: "🐍" },
      { name: "SQL", icon: "🗄️" },
    ],
  },
  {
    category: "Data & Analysis",
    items: [
      { name: "pandas", icon: "🐼" },
      { name: "scikit-learn", icon: "🤖" },
      { name: "Plotly", icon: "📊" },
    ],
  },
  {
    category: "Tools",
    items: [{ name: "Git", icon: "🔀" }],
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
            Toolkit
          </p>
          <h2 className="text-3xl text-gray-900 dark:text-slate-100">
            Skills
          </h2>
          <p className="mt-2 text-gray-500 dark:text-slate-400">
            Technologies I use to work with economic data.
          </p>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row gap-10">
          {skills.map(({ category, items }) => (
            <div key={category} className="flex-1">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-400 dark:text-slate-500 mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {items.map(({ name, icon }) => (
                  <li
                    key={name}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:border-primary transition-colors"
                  >
                    <span className="text-lg" aria-hidden="true">
                      {icon}
                    </span>
                    <span className="text-sm font-medium text-gray-800 dark:text-slate-200">
                      {name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
