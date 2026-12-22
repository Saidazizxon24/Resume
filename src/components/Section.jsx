export default function Section({ id, index, title, children, className = '' }) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-20 sm:py-24 ${className}`}>
      <div className="container-page">
        <h2 id={headingId} className="mb-10 flex items-center gap-4 text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-3xl">
          <span className="font-mono text-base font-medium text-emerald-600 dark:text-emerald-400">{index}.</span>
          {title}
          <span aria-hidden="true" className="no-print h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        </h2>
        {children}
      </div>
    </section>
  );
}
