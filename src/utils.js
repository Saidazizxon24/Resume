import { profile } from './data/profile';

export function downloadResume() {
  if (profile.resumeUrl) {
    const a = document.createElement('a');
    a.href = profile.resumeUrl;
    a.download = `${profile.name.replace(/\s+/g, '_')}_Resume.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  } else {
    window.print();
  }
}
