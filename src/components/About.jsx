import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { focusAreas } from '../constants';

const About = () => (
  <section id='about' className='container-x py-28'>
    <SectionHeader
      index='01'
      label='About'
      title='Engineer by trade, communicator by background.'
    />

    <div className='grid gap-12 lg:grid-cols-[1fr_1.1fr]'>
      <Reveal className='space-y-5 text-[15.5px] leading-7 text-fog-500'>
        <p>
          I&apos;m a full-stack software developer at <span className='text-fog-100'>stuckeGROUP</span>, an electronics
          group, where I work across the whole system: desktop interfaces, backend services, databases, containers,
          and sometimes the firmware on the device itself.
        </p>
        <p>
          The frontend is where I&apos;m most at home. I care about interfaces that are clear, fast and pleasant to
          use, built on code that the next developer can trust.
        </p>
        <p>
          Before software I spent about 15 years working directly with clients, and over 10 years leading the bass
          section of an orchestra. Both taught me to listen first, work as a team, and pay attention to detail.
        </p>
      </Reveal>

      <div className='grid gap-4'>
        {focusAreas.map((area, i) => (
          <Reveal key={area.title} delay={i * 0.08}>
            <div className='panel group flex gap-5 p-5 transition-colors hover:border-accent/40'>
              <span className='flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-ink-700 bg-ink-850 font-mono text-[11px] text-accent'>
                {area.code}
              </span>
              <div>
                <h3 className='text-[15px] font-medium text-fog-100'>{area.title}</h3>
                <p className='mt-1.5 text-[14px] leading-6 text-fog-500'>{area.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default About;
