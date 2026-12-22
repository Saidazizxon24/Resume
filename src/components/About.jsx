import Section from './Section';
import { about, profile } from '../data/profile';

const facts = [
  { label: 'Based in', value: profile.location },
  { label: 'Focus', value: 'React · Tailwind CSS' },
  { label: 'Languages', value: 'Uzbek · English · Russian' },
];

export default function About() {
  return (
    <Section id="about" index="01" title="About Me">
      <div className="grid gap-10 md:grid-cols-[1fr_16rem]">
        <div className="space-y-4 text-base leading-relaxed sm:text-lg">
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <dl className="card h-fit divide-y divide-zinc-200 p-0 dark:divide-zinc-800">
          {facts.map((f) => (
            <div key={f.label} className="px-5 py-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-zinc-500">{f.label}</dt>
              <dd className="mt-1 font-medium text-zinc-900 dark:text-zinc-100">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
