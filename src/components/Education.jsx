import { FiAward, FiBookOpen } from 'react-icons/fi';
import Section from './Section';
import { education, certifications } from '../data/profile';

export default function Education() {
  return (
    <Section id="education" index="05" title="Education & Certifications">
      <ul className="grid gap-6">
        {education.map((e) => (
          <li key={e.degree} className="card flex flex-col gap-6 p-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex gap-4">
              <span className="no-print mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                {e.certificateQr ? <FiAward className="h-5 w-5" aria-hidden="true" /> : <FiBookOpen className="h-5 w-5" aria-hidden="true" />}
              </span>
              <div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{e.degree}</h3>
                <p className="mt-1 text-zinc-600 dark:text-zinc-400">{e.school}</p>
                <p className="mt-1 font-mono text-xs text-zinc-500">{e.period}</p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Key courses">
                  {e.details.map((d) => (
                    <li key={d} className="badge">{d}</li>
                  ))}
                </ul>
              </div>
            </div>
            {e.certificateQr && (
              <figure className="no-print shrink-0 self-center sm:self-start">
                <img
                  src={e.certificateQr}
                  alt="QR code linking to my Coddy Camp graduation certificate"
                  loading="lazy"
                  className="h-32 w-32 rounded-lg border border-zinc-200 bg-white object-contain p-1.5 dark:border-zinc-800"
                />
                <figcaption className="mt-2 text-center font-mono text-[11px] text-zinc-500">Scan to verify</figcaption>
              </figure>
            )}
          </li>
        ))}
      </ul>
      <h3 className="mb-6 mt-12 text-xl font-semibold text-zinc-900 dark:text-zinc-100">Certifications</h3>
      <ul className="grid gap-4 md:grid-cols-3">
        {certifications.map((c) => (
          <li key={c.name} className="card p-5">
            <h4 className="font-semibold text-zinc-900 dark:text-zinc-100">{c.name}</h4>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{c.issuer}</p>
            <p className="mt-2 font-mono text-xs text-zinc-500">{c.date}</p>
            {c.note && <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{c.note}</p>}
          </li>
        ))}
      </ul>
    </Section>
  );
}
