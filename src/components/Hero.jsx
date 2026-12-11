import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import NetworkCanvas from './NetworkCanvas';
import { profile, resume } from '../assets';
import { profileInfo, highlights } from '../constants';

const roles = [
  'full-stack C# / .NET developer',
  'cross-platform desktop apps with Avalonia UI',
  'frontends in React & TypeScript',
  'backends on ASP.NET Core & SQL Server'
];

// Types each role out, holds it, then deletes it.
const useTypewriter = (words) => {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    let delay = deleting ? 28 : 55;
    if (!deleting && text === word) delay = 1800;
    if (deleting && text === '') delay = 300;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === '') {
        setDeleting(false);
        setIndex((index + 1) % words.length);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return text;
};

const K = ({ children }) => <span className='text-[#c792ea]'>{children}</span>;
const T = ({ children }) => <span className='text-[#82aaff]'>{children}</span>;
const S = ({ children }) => <span className='text-[#c3e88d]'>{children}</span>;
const C = ({ children }) => <span className='text-fog-600'>{children}</span>;

const CodeCard = () => (
  <div className='panel w-[300px] overflow-hidden shadow-2xl shadow-black/60 sm:w-[340px]'>
    <div className='flex items-center gap-1.5 border-b border-ink-700 px-4 py-2.5'>
      <span className='h-2.5 w-2.5 rounded-full bg-ink-600' />
      <span className='h-2.5 w-2.5 rounded-full bg-ink-600' />
      <span className='h-2.5 w-2.5 rounded-full bg-ink-600' />
      <span className='ml-3 font-mono text-[11px] text-fog-500'>Developer.cs</span>
    </div>
    <pre className='overflow-x-auto px-4 py-4 font-mono text-[11.5px] leading-[1.75] text-fog-300 sm:text-[12px]'>
      <C>{'// open to interesting problems'}</C>
      {'\n'}
      <K>public sealed record</K> <T>Developer</T>({'\n'}
      {'  '}<T>string</T> Name  = <S>&quot;Rui Afonso&quot;</S>,{'\n'}
      {'  '}<T>string</T> Base  = <S>&quot;Hamburg, DE&quot;</S>,{'\n'}
      {'  '}<T>string</T>[] Stack = [{'\n'}
      {'    '}<S>&quot;C#&quot;</S>, <S>&quot;.NET&quot;</S>, <S>&quot;Avalonia&quot;</S>,{'\n'}
      {'    '}<S>&quot;React&quot;</S>, <S>&quot;Docker&quot;</S>]);
    </pre>
  </div>
);

const Hero = () => {
  const typed = useTypewriter(roles);

  return (
    <section id='top' className='relative overflow-hidden'>
      <div className='grid-bg pointer-events-none absolute inset-0' />
      <div className='pointer-events-none absolute left-1/2 top-[-20%] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent-glow blur-[120px]' />
      <NetworkCanvas />

      <div className='container-x relative grid min-h-screen items-center gap-16 pb-20 pt-28 lg:grid-cols-[1.15fr_0.85fr] lg:pt-16'>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className='inline-flex items-center gap-2.5 rounded-full border border-ink-700 bg-ink-900/80 px-3.5 py-1.5'>
            <span className='h-2 w-2 animate-pulseDot rounded-full bg-accent' />
            <span className='font-mono text-[11.5px] text-fog-300'>
              Currently building software at {profileInfo.currently}
            </span>
          </div>

          <h1 className='mt-7 text-5xl font-semibold tracking-tight text-fog-100 sm:text-6xl lg:text-7xl'>
            Rui Afonso
          </h1>

          <p className='mt-5 h-7 font-mono text-[15px] text-fog-300 sm:text-[17px]'>
            <span className='text-accent'>&gt;</span> {typed}
            <span className='ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[3px] animate-blink bg-accent' />
          </p>

          <p className='mt-7 max-w-xl text-[16px] leading-7 text-fog-500'>
            Software developer in Hamburg, building desktop, web and device software end to end in C# and .NET.
            My focus is the frontend: clear, fast interfaces backed by solid engineering.
          </p>

          <div className='mt-9 flex flex-wrap gap-3'>
            <a href='#projects' className='btn-primary'>
              View projects
              <span aria-hidden='true'>→</span>
            </a>
            <a href={resume} target='_blank' rel='noreferrer' className='btn-ghost'>
              Résumé
            </a>
            <a href={profileInfo.github} target='_blank' rel='noreferrer' className='btn-ghost'>
              GitHub
            </a>
          </div>

          <dl className='mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-700/80 pt-6'>
            {highlights.map((h) => (
              <div key={h.label}>
                <dt className='font-mono text-xl text-fog-100 sm:text-2xl'>{h.value}</dt>
                <dd className='mt-1 text-[12px] leading-5 text-fog-500'>{h.label}</dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          className='relative mx-auto w-full max-w-[400px] pb-20 lg:pb-0'
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className='brackets'>
            <div className='relative aspect-[4/5] overflow-hidden rounded-xl border border-ink-700'>
              <img
                src={profile}
                alt='Portrait of Rui Afonso'
                className='h-full w-full origin-[56%_42%] scale-[1.55] object-cover grayscale-[20%]'
              />
              <div className='absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent' />
              <span className='absolute right-3 top-3 rounded bg-ink-950/70 px-2 py-1 font-mono text-[10.5px] text-fog-300 backdrop-blur'>
                53.55°N · 9.99°E
              </span>
            </div>
          </div>
          <div className='absolute -bottom-6 left-0 sm:-left-20 lg:-bottom-20'>
            <CodeCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
