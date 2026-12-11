import { profileInfo } from '../constants';

const Footer = () => (
  <footer className='border-t border-ink-700/70'>
    <div className='container-x flex flex-col items-center justify-between gap-3 py-8 font-mono text-[12px] text-fog-600 sm:flex-row'>
      <span>
        © {new Date().getFullYear()} {profileInfo.name}
      </span>
      <span>Built with React, Tailwind &amp; a canvas of nodes</span>
    </div>
  </footer>
);

export default Footer;
