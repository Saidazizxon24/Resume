import { FiArrowUp } from 'react-icons/fi';
import { profile, socials } from '../data/profile';
import SocialIcon from './SocialIcon';

export default function Footer() {
  return (
    <footer className="no-print border-t border-zinc-200 py-8 dark:border-zinc-800">
      <div className="container-page flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-zinc-500">
          © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
        </p>
        <div className="flex items-center gap-1">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${s.label} (opens in a new tab)`}
              className="rounded-md p-2 text-zinc-500 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
            >
              <SocialIcon name={s.icon} className="h-4 w-4" />
            </a>
          ))}
          <a href="#top" aria-label="Back to top" className="ml-2 rounded-md border border-zinc-200 p-2 text-zinc-500 transition-colors hover:border-emerald-500/50 hover:text-emerald-600 dark:border-zinc-800 dark:hover:text-emerald-400">
            <FiArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
