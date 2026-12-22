import { FiDownload, FiMail, FiMapPin } from 'react-icons/fi';
import { profile, socials } from '../data/profile';
import { downloadResume } from '../utils';
import SocialIcon from './SocialIcon';

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40">
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(113_113_122/0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgb(113_113_122/0.08)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]"
      />
      <div aria-hidden="true" className="no-print pointer-events-none absolute left-1/2 top-0 -z-10 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="container-page flex flex-col-reverse items-start gap-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to internships & junior roles
          </p>
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-mono text-lg text-emerald-600 dark:text-emerald-400 sm:text-xl">{profile.role}</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">{profile.tagline}</p>

          <p className="mt-4 flex items-center gap-2 text-sm text-zinc-500">
            <FiMapPin className="h-4 w-4" aria-hidden="true" />
            {profile.location}
          </p>

          <div className="no-print mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={downloadResume} className="btn-primary">
              <FiDownload className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </button>
            <a href="#contact" className="btn-secondary">
              <FiMail className="h-4 w-4" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <ul className="no-print mt-8 flex gap-2" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label} (opens in a new tab)`}
                  className="inline-flex rounded-lg p-2 text-zinc-500 transition-all hover:-translate-y-0.5 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {profile.photo && (
          <div className="no-print relative shrink-0">
            <div aria-hidden="true" className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 opacity-40 blur-md" />
            <img
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              width="256"
              height="256"
              className="relative h-40 w-40 rounded-2xl border border-zinc-200 object-cover object-top dark:border-zinc-800 sm:h-56 sm:w-56 lg:h-64 lg:w-64"
            />
          </div>
        )}
      </div>
    </section>
  );
}
