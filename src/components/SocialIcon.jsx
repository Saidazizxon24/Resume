import { FiGithub, FiInstagram, FiYoutube, FiLinkedin, FiMail } from 'react-icons/fi';
import { FaTelegramPlane } from 'react-icons/fa';

const icons = {
  github: FiGithub,
  telegram: FaTelegramPlane,
  instagram: FiInstagram,
  youtube: FiYoutube,
  linkedin: FiLinkedin,
  mail: FiMail,
};

export default function SocialIcon({ name, className = 'h-5 w-5' }) {
  const Icon = icons[name] ?? FiMail;
  return <Icon className={className} aria-hidden="true" />;
}
