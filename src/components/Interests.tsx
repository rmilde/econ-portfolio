const interests = [
  {
    title: "Labor Economics & Inequality",
    description:
      "My research interests center on the spatial dimensions of wage dispersion and the growing divide between capital owners and wage earners. I examine how geographic concentration of economic activity, firm-level pay hierarchies, and the declining labor share of income interact to reproduce inequality across place and class.",
    icon: <ScaleIcon />,
  },
  {
    title: "Green Jobs & Sustainability",
    description:
      "As climate change reshapes the structure of production, I study the labor market implications of the low-carbon transition — including worker displacement in carbon-intensive industries and the accessibility of emerging green employment. I take the view that climate is not a niche subfield but a structural force that will increasingly condition outcomes across every area of economics.",
    icon: <LeafIcon />,
  },
];

export function Interests() {
  return (
    <section id="interests" className="py-24 bg-gray-50 dark:bg-slate-900">
      <div className="max-w-5xl mx-auto px-6">
        <div>
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
            Research
          </p>
          <h2 className="text-3xl text-gray-900 dark:text-slate-100">
            Interests
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {interests.map(({ title, description, icon }) => (
            <div
              key={title}
              className="rounded-xl border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-8"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-subtle text-primary mb-5">
                {icon}
              </div>
              <h3 className="text-lg text-gray-900 dark:text-slate-100 mb-3">
                {title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-slate-400 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScaleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18M3 6l9-3 9 3M5 10l-2 5h4L5 10zM19 10l-2 5h4l-2-5zM3 21h18" />
    </svg>
  );
}

function LeafIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
    </svg>
  );
}
