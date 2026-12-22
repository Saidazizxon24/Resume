import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiCopy, FiCheck, FiPhone, FiSend } from 'react-icons/fi';
import Section from './Section';
import SocialIcon from './SocialIcon';
import { profile, socials, emailjsConfig } from '../data/profile';

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = profile.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-stretch overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
      <a href={`mailto:${profile.email}`} className="min-w-0 flex-1 truncate bg-white px-4 py-3 font-mono text-sm text-zinc-900 hover:text-emerald-600 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:text-emerald-400">
        {profile.email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="no-print flex items-center gap-2 border-l border-zinc-200 bg-zinc-50 px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
        aria-label={copied ? 'Email copied' : 'Copy email address'}
      >
        {copied ? <FiCheck className="h-4 w-4 text-emerald-500" aria-hidden="true" /> : <FiCopy className="h-4 w-4" aria-hidden="true" />}
        <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">{copied ? 'Email address copied to clipboard' : ''}</span>
    </div>
  );
}

const inputClass =
  'mt-1.5 block w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-600';

function ContactForm() {
  const form = useRef(null);
  const [status, setStatus] = useState('idle');

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await emailjs.sendForm(emailjsConfig.serviceId, emailjsConfig.templateId, form.current, {
        publicKey: emailjsConfig.publicKey,
      });
      setStatus('sent');
      form.current.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <form ref={form} onSubmit={onSubmit} className="no-print card space-y-4 p-6" aria-describedby="form-status">
      <div>
        <label htmlFor="name" className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Name</label>
        <input id="name" name="name" type="text" autoComplete="name" required placeholder="Your name" className={inputClass} />
      </div>
      <div>
        <label htmlFor="email" className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={inputClass} />
      </div>
      <div>
        <label htmlFor="message" className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Message</label>
        <textarea id="message" name="message" rows={4} required placeholder="Tell me about your project or role…" className={inputClass} />
      </div>
      <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:cursor-wait disabled:opacity-70">
        <FiSend className="h-4 w-4" aria-hidden="true" />
        {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
      <p id="form-status" role="status" aria-live="polite" className="min-h-[1.25rem] text-sm">
        {status === 'sent' && <span className="text-emerald-600 dark:text-emerald-400">Thanks! Your message was sent — I’ll reply soon.</span>}
        {status === 'error' && <span className="text-red-600 dark:text-red-400">Something went wrong. Please email me directly instead.</span>}
      </p>
    </form>
  );
}

export default function Contact() {
  return (
    <Section id="contact" index="06" title="Get In Touch">
      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="text-base leading-relaxed sm:text-lg">
            I’m currently looking for internships and junior frontend roles. Whether you have an opportunity, a project idea or just want
            to say hi, my inbox is open.
          </p>
          <div className="mt-8 space-y-4">
            <CopyEmail />
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-3 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">
              <FiPhone className="h-4 w-4" aria-hidden="true" />
              {profile.phone}
            </a>
          </div>
          <ul className="no-print mt-8 flex flex-wrap gap-3" aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="badge gap-2 !py-2 !text-sm hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-700 dark:hover:text-emerald-300"
                  aria-label={`${s.label} (opens in a new tab)`}
                >
                  <SocialIcon name={s.icon} className="h-4 w-4" />
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
