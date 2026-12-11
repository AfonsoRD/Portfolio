import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { projects, profileInfo } from '../constants';

const Arrow = () => (
  <svg viewBox='0 0 16 16' className='h-3.5 w-3.5' fill='none' stroke='currentColor' strokeWidth='1.5' aria-hidden='true'>
    <path d='M5 11L11 5M6 5h5v5' />
  </svg>
);

const ProjectCard = ({ project, index }) => (
  <article className='panel group flex h-full flex-col overflow-hidden transition-colors hover:border-accent/40'>
    <div className='relative aspect-[16/9] overflow-hidden border-b border-ink-700'>
      <img
        src={project.image}
        alt={`Screenshot of ${project.name}`}
        className='h-full w-full object-cover object-top opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100'
      />
      <span className='absolute left-3 top-3 rounded bg-ink-950/80 px-2 py-1 font-mono text-[10.5px] text-fog-300 backdrop-blur'>
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>

    <div className='flex flex-1 flex-col p-6'>
      <h3 className='text-lg font-medium text-fog-100'>{project.name}</h3>
      <p className='mt-2 flex-1 text-[14px] leading-6 text-fog-500'>{project.description}</p>

      <div className='mt-5 flex flex-wrap gap-2'>
        {project.tags.map((t) => (
          <span key={t} className='chip'>
            {t}
          </span>
        ))}
      </div>

      <div className='mt-6 flex gap-5 border-t border-ink-700/70 pt-4 font-mono text-[12px]'>
        {project.website_link && (
          <a href={project.website_link} target='_blank' rel='noreferrer' className='inline-flex items-center gap-1.5 text-accent hover:underline'>
            Live <Arrow />
          </a>
        )}
        {project.source_code_link && (
          <a href={project.source_code_link} target='_blank' rel='noreferrer' className='inline-flex items-center gap-1.5 text-fog-300 hover:text-fog-100'>
            Source <Arrow />
          </a>
        )}
      </div>
    </div>
  </article>
);

const Projects = () => (
  <section id='projects' className='container-x py-28'>
    <SectionHeader
      index='04'
      label='Projects'
      title='Selected work.'
      intro='Web projects from before my .NET role. My professional work is closed source.'
    />

    <div className='grid gap-6 md:grid-cols-2'>
      {projects.map((p, i) => (
        <Reveal key={p.name} delay={(i % 2) * 0.08}>
          <ProjectCard project={p} index={i} />
        </Reveal>
      ))}
    </div>

    <Reveal className='mt-10 text-center'>
      <a href={profileInfo.github} target='_blank' rel='noreferrer' className='btn-ghost font-mono !text-[12px]'>
        More on GitHub <Arrow />
      </a>
    </Reveal>
  </section>
);

export default Projects;
