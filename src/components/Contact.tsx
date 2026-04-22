export function Contact() {
  return (
    <section
      id="contact"
      className="py-24 bg-gray-50 dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800"
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="max-w-lg">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary mb-2">
            Contact
          </p>
          <h2 className="text-3xl text-gray-900 dark:text-slate-100">
            Get in Touch
          </h2>
          <p className="mt-3 text-gray-500 dark:text-slate-400 leading-relaxed">
            I&rsquo;m open to research collaborations, internship opportunities,
            and conversations about labor economics and the green transition.
          </p>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <ContactLink
            href="mailto:milde.r@northeastern.edu"
            label="milde.r@northeastern.edu"
            icon={<EmailIcon />}
          />
          <ContactLink
            href="https://www.linkedin.com/in/rebeccamilde"
            label="LinkedIn"
            icon={<LinkedInIcon />}
            external
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 mt-20 pt-8 border-t border-gray-200 dark:border-slate-800">
        <p className="text-xs text-gray-400 dark:text-slate-600">
          © {new Date().getFullYear()} Rebecca Milde
        </p>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  label,
  icon,
  external,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="inline-flex items-center gap-3 px-5 py-3 rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium text-gray-700 dark:text-slate-300 hover:border-primary hover:text-primary transition-colors"
    >
      <span className="text-primary">{icon}</span>
      {label}
    </a>
  );
}

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
