import { useState } from 'react';
import emailjs from '@emailjs/browser';
import SectionHeader from './SectionHeader';
import Reveal from './Reveal';
import { profileInfo } from '../constants';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');

    emailjs
      .send(
        'service_hvolcdt',
        'template_lel3kp7',
        {
          from_name: form.name,
          to_name: profileInfo.name,
          from_email: form.email,
          to_email: profileInfo.email,
          message: form.message
        },
        'XJYnDQC_dXkvUwYm-'
      )
      .then(
        () => {
          setStatus('sent');
          setForm({ name: '', email: '', message: '' });
        },
        (error) => {
          console.error(error);
          setStatus('error');
        }
      );
  };

  return (
    <section id='contact' className='container-x py-28'>
      <SectionHeader
        index='05'
        label='Contact'
        title="Let's build something."
        intro='Have a role, a project or a question? I usually reply within a day or two.'
      />

      <div className='grid gap-10 lg:grid-cols-[0.8fr_1.2fr]'>
        <Reveal className='space-y-4'>
          {[
            { k: 'email', v: profileInfo.email, href: `mailto:${profileInfo.email}` },
            { k: 'github', v: 'github.com/AfonsoRD', href: profileInfo.github },
            ...(profileInfo.linkedin ? [{ k: 'linkedin', v: 'LinkedIn', href: profileInfo.linkedin }] : []),
            { k: 'location', v: profileInfo.location }
          ].map((row) => (
            <div key={row.k} className='panel flex items-center justify-between gap-4 px-5 py-4'>
              <span className='label'>{row.k}</span>
              {row.href ? (
                <a href={row.href} target='_blank' rel='noreferrer' className='truncate text-[14px] text-fog-100 hover:text-accent'>
                  {row.v}
                </a>
              ) : (
                <span className='text-[14px] text-fog-100'>{row.v}</span>
              )}
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={handleSubmit} className='panel space-y-5 p-6 sm:p-8'>
            <div className='grid gap-5 sm:grid-cols-2'>
              <label className='block'>
                <span className='label mb-2 block'>Name</span>
                <input name='name' value={form.name} onChange={handleChange} required className='field' placeholder='Your name' />
              </label>
              <label className='block'>
                <span className='label mb-2 block'>Email</span>
                <input type='email' name='email' value={form.email} onChange={handleChange} required className='field' placeholder='you@company.com' />
              </label>
            </div>
            <label className='block'>
              <span className='label mb-2 block'>Message</span>
              <textarea name='message' rows={6} value={form.message} onChange={handleChange} required className='field resize-none' placeholder='What are you working on?' />
            </label>

            <div className='flex flex-wrap items-center gap-4'>
              <button type='submit' disabled={status === 'sending'} className='btn-primary disabled:opacity-60'>
                {status === 'sending' ? 'Sending…' : 'Send message'}
              </button>
              <p role='status' className='font-mono text-[12px]'>
                {status === 'sent' && <span className='text-accent'>✓ Message sent. Thank you!</span>}
                {status === 'error' && <span className='text-red-400'>Something went wrong. Please email me directly.</span>}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
