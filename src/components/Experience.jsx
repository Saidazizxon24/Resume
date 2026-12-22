import Section from './Section';
import { experience } from '../data/profile';

export default function Experience() {
  return (
    <Section id="experience" index="03" title="Experience & Leadership">
      <ol className="relative space-y-10 border-l border-zinc-200 pl-6 dark:border-zinc-800 sm:pl-8">
        {experience.map((job) => (
          <li key={job.role + job.org} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-emerald-500 bg-white dark:bg-zinc-950 sm:-left-[39px]"
            />
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {job.role} <span className="text-emerald-600 dark:text-emerald-400">@ {job.org}</span>
              </h3>
              <p className="shrink-0 font-mono text-xs text-zinc-500">{job.period}</p>
            </div>
            <ul className="mt-3 space-y-2">
              {job.points.map((pt) => (
                <li key={pt} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                  {pt}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
