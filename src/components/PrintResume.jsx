import { profile, experience, projects, education, skills, certifications } from '../data/profile';

function Block({ title, tight = false, children }) {
  return (
    <div className="mt-2.5">
      <h2 className="mb-1.5 border-b border-zinc-400 pb-0.5 text-[10.5pt] font-bold uppercase tracking-wide">{title}</h2>
      <div className={tight ? 'space-y-0.5' : 'space-y-1.5'}>{children}</div>
    </div>
  );
}

function Row({ title, org, period }) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h3>
        <strong className="font-semibold">{title}</strong>, {org}
      </h3>
      <span className="shrink-0">{period}</span>
    </div>
  );
}

// One-page A4 resume. Hidden on screen; it is the only thing that prints.
// To stay on one page it shows two points per job and only projects with a live demo.
export default function PrintResume() {
  return (
    <div className="hidden text-[9pt] leading-snug print:block">
      <h1 className="text-[20pt] font-bold leading-tight">{profile.name}</h1>
      <p className="text-[11pt]">{profile.role}</p>
      <p className="mt-1">
        {profile.location} | <a href={`mailto:${profile.email}`}>{profile.email}</a> |{' '}
        <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`}>{profile.phone}</a>
      </p>
      <p>
        <a href="https://www.linkedin.com/in/saidazizxon-saydinabiyev">linkedin.com/in/saidazizxon-saydinabiyev</a> |{' '}
        <a href="https://github.com/Saidazizxon24">github.com/Saidazizxon24</a>
      </p>

      <Block title="Summary">
        <p>{profile.tagline}</p>
      </Block>

      <Block title="Experience">
        {experience.map((job) => (
          <div key={job.role + job.org}>
            <Row title={job.role} org={job.org} period={job.period} />
            <ul className="list-disc pl-4">
              {job.points.slice(0, 2).map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
          </div>
        ))}
      </Block>

      <Block title="Projects">
        {projects.filter((p) => p.demo).map((p) => (
          <div key={p.title}>
            <h3>
              <strong className="font-semibold">{p.title}</strong> ({p.stack.join(', ')}) |{' '}
              <a href={p.demo} className="underline">{p.demoLabel ?? 'Live demo'}</a>
            </h3>
            <p>{p.solution}</p>
          </div>
        ))}
      </Block>

      <Block title="Education" tight>
        {education.map((e) => (
          <div key={e.degree}>
            <Row title={e.degree} org={e.school} period={e.period} />
          </div>
        ))}
      </Block>

      <Block title="Skills" tight>
        {skills.map((g) => (
          <p key={g.group}>
            <strong className="font-semibold">{g.group}:</strong> {g.items.join(', ')}
          </p>
        ))}
      </Block>

      <Block title="Certifications" tight>
        {certifications.map((c) => (
          <Row key={c.name} title={c.name} org={c.issuer} period={c.date} />
        ))}
      </Block>
    </div>
  );
}
