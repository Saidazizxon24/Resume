import { FiCode, FiLayout, FiDatabase, FiTool, FiPenTool } from 'react-icons/fi';
import Section from './Section';
import { skills } from '../data/profile';

const groupIcons = {
  Programming: FiCode,
  Frontend: FiLayout,
  'Backend & Databases': FiDatabase,
  'Tools & Workflow': FiTool,
  Design: FiPenTool,
};

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Technical Skills">
      <div className="grid gap-4 sm:grid-cols-2">
        {skills.map((g) => {
          const Icon = groupIcons[g.group] ?? FiCode;
          return (
            <div key={g.group} className="card p-5 transition-colors hover:border-emerald-500/40 sm:odd:last:col-span-2">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                <Icon className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                {g.group}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="badge hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-300">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
