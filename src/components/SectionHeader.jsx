import Reveal from './Reveal';

const SectionHeader = ({ index, label, title, intro }) => (
  <Reveal className='mb-12 max-w-2xl'>
    <p className='label flex items-center gap-3'>
      <span className='text-accent'>{index}</span>
      <span className='h-px w-8 bg-ink-600' />
      {label}
    </p>
    <h2 className='mt-4 text-3xl font-semibold tracking-tight text-fog-100 sm:text-4xl'>
      {title}
    </h2>
    {intro && <p className='mt-4 text-[15px] leading-7 text-fog-500'>{intro}</p>}
  </Reveal>
);

export default SectionHeader;
