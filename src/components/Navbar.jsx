import { useEffect, useState } from 'react';
import { navLinks, profileInfo } from '../constants';
import { logo, menu, close } from '../assets';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-ink-700/70 bg-ink-950/80 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <nav className='container-x flex h-16 items-center justify-between'>
        <a href='#top' className='flex items-center gap-3' onClick={() => setOpen(false)}>
          <img src={logo} alt='' className='h-7 w-7' />
          <span className='font-mono text-[13px] text-fog-100'>
            rui<span className='text-accent'>.</span>afonso
          </span>
        </a>

        <ul className='hidden items-center gap-8 md:flex'>
          {navLinks.map((link, i) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`font-mono text-[12px] transition-colors ${
                  active === link.id ? 'text-accent' : 'text-fog-500 hover:text-fog-100'
                }`}
              >
                <span className='text-fog-600'>0{i + 1}.</span> {link.title}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${profileInfo.email}`} className='btn-ghost !px-4 !py-2 !text-[12px] font-mono'>
              Get in touch
            </a>
          </li>
        </ul>

        <button
          className='md:hidden'
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <img src={open ? close : menu} alt='' className='h-6 w-6' />
        </button>
      </nav>

      {open && (
        <div className='border-t border-ink-700 bg-ink-950/95 backdrop-blur-md md:hidden'>
          <ul className='container-x flex flex-col gap-1 py-4'>
            {navLinks.map((link, i) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  className='block py-2 font-mono text-[13px] text-fog-300'
                >
                  <span className='text-accent'>0{i + 1}.</span> {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
