import { useState } from 'react';
import { FiExternalLink, FiGithub, FiFolder } from 'react-icons/fi';
import Section from './Section';
import { projects } from '../data/profile';

function Cover({ src, title }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-500/20 via-zinc-100 to-cyan-500/20 dark:via-zinc-900">
        <span className="font-mono text-sm text-zinc-500">&lt;{title.replace(/\s+/g, '')} /&gt;</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={`Screenshot of ${title}`}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
  );
}

export default function Projects() {
  return (
    <Section id="projects" index="04" title="Featured Projects">
      <ul className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <li key={p.title}>
            <article className="card group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-xl hover:shadow-emerald-500/5">
              <div className="no-print aspect-[16/9] overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
                <Cover src={p.image} title={p.title} />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  <FiFolder className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">Problem · </span>
                  {p.problem}
                </p>
                <p className="mt-2 text-sm leading-relaxed">
                  <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">Solution · </span>
                  {p.solution}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
                  {p.stack.map((t) => (
                    <li key={t} className="badge">{t}</li>
                  ))}
                </ul>
                <div className="no-print mt-auto flex gap-5 pt-5 text-sm font-medium">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noopener noreferrer" className="link-accent inline-flex items-center gap-1.5" aria-label={`${p.demoLabel ?? 'Live demo'} of ${p.title} (opens in a new tab)`}>
                      <FiExternalLink className="h-4 w-4" aria-hidden="true" /> {p.demoLabel ?? 'Live Demo'}
                    </a>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline dark:text-zinc-400 dark:hover:text-zinc-100" aria-label={`${p.title} on GitHub (opens in a new tab)`}>
                      <FiGithub className="h-4 w-4" aria-hidden="true" /> GitHub
                    </a>
                  )}
                </div>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
