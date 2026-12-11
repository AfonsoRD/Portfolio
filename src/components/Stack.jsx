import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { stack } from '../constants';

const Stack = () => (
  <section id='stack' className='container-x py-28'>
    <SectionHeader
      index='03'
      label='Stack'
      title='Tools I use to ship.'
      intro='Day to day I work in C# and .NET. For the web I bring React and TypeScript.'
    />

    <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
      {stack.map((group, i) => (
        <Reveal key={group.group} delay={i * 0.06} className={i === 0 ? 'lg:col-span-1' : ''}>
          <div className='panel h-full p-6 transition-colors hover:border-accent/40'>
            <div className='flex items-center justify-between'>
              <h3 className='text-[15px] font-medium text-fog-100'>{group.group}</h3>
              <span className='font-mono text-[11px] text-fog-600'>
                {String(group.items.length).padStart(2, '0')}
              </span>
            </div>
            <div className='mt-5 flex flex-wrap gap-2'>
              {group.items.map((item) => (
                <span key={item} className='chip transition-colors hover:border-accent/50 hover:text-accent'>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}

      <Reveal delay={0.3}>
        <div className='flex h-full flex-col justify-between rounded-xl border border-dashed border-ink-700 p-6'>
          <p className='font-mono text-[12.5px] leading-6 text-fog-500'>
            <span className='text-accent'>$</span> dotnet new learning
            <br />
            <span className='text-fog-600'>{'// always adding to this list'}</span>
          </p>
          <p className='mt-6 text-[13px] text-fog-600'>Picking things up quickly is part of the job.</p>
        </div>
      </Reveal>
    </div>
  </section>
);

export default Stack;
