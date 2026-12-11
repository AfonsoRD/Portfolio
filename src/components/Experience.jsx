import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { experiences, earlierCareer } from '../constants';

const Role = ({ exp }) => (
  <div className='relative pl-10'>
    <span
      className={`absolute left-0 top-1.5 flex h-[15px] w-[15px] items-center justify-center rounded-full border ${
        exp.current ? 'border-accent bg-ink-950' : 'border-ink-600 bg-ink-950'
      }`}
    >
      <span className={`h-[5px] w-[5px] rounded-full ${exp.current ? 'animate-pulseDot bg-accent' : 'bg-ink-600'}`} />
    </span>

    <div className={`panel p-6 sm:p-7 ${exp.current ? 'border-accent/30' : ''}`}>
      <div className='flex flex-wrap items-start justify-between gap-x-6 gap-y-2'>
        <div>
          <h3 className='text-lg font-medium text-fog-100'>{exp.title}</h3>
          <p className='mt-1 text-[14px] text-fog-300'>{exp.company}</p>
          {exp.location && <p className='mt-0.5 text-[13px] text-fog-600'>{exp.location}</p>}
        </div>
        <span className={`font-mono text-[12px] ${exp.current ? 'text-accent' : 'text-fog-500'}`}>{exp.date}</span>
      </div>

      <ul className='mt-5 space-y-2.5'>
        {exp.points.map((p) => (
          <li key={p} className='flex gap-3 text-[14.5px] leading-6 text-fog-500'>
            <span className='mt-[10px] h-px w-3 shrink-0 bg-accent/70' />
            {p}
          </li>
        ))}
      </ul>

      <div className='mt-6 flex flex-wrap gap-2'>
        {exp.tags.map((t) => (
          <span key={t} className='chip'>
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Experience = () => (
  <section id='experience' className='container-x py-28'>
    <SectionHeader
      index='02'
      label='Experience'
      title='Where I build.'
      intro='Professional software work first, then the client-facing career that came before it.'
    />

    <div className='relative'>
      <div className='absolute bottom-4 left-[7px] top-3 w-px bg-gradient-to-b from-accent/60 via-ink-700 to-transparent' />
      <div className='space-y-8'>
        {experiences.map((exp, i) => (
          <Reveal key={exp.title} delay={i * 0.08}>
            <Role exp={exp} />
          </Reveal>
        ))}
      </div>
    </div>

    <Reveal className='mt-16'>
      <p className='label mb-5'>Before software</p>
      <div className='panel divide-y divide-ink-700/70'>
        {earlierCareer.map((job) => (
          <div key={job.title} className='flex items-center gap-4 px-5 py-3.5'>
            <span className='flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-fog-100/90 p-1.5'>
              <img src={job.logo} alt='' className='h-full w-full object-contain' />
            </span>
            <div className='min-w-0 flex-1 sm:flex sm:items-baseline sm:gap-3'>
              <p className='truncate text-[14px] text-fog-100'>{job.title}</p>
              <p className='truncate text-[13px] text-fog-500'>{job.company}</p>
            </div>
            <span className='font-mono text-[12px] text-fog-600'>{job.date}</span>
          </div>
        ))}
      </div>
    </Reveal>
  </section>
);

export default Experience;
