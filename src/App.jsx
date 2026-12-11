import { Navbar, Hero, About, Experience, Stack, Projects, Contact, Footer } from './components';

const Divider = () => (
  <div className='container-x'>
    <div className='h-px bg-gradient-to-r from-transparent via-ink-700 to-transparent' />
  </div>
);

const App = () => (
  <div className='relative min-h-screen bg-ink-950'>
    <Navbar />
    <main>
      <Hero />
      <About />
      <Divider />
      <Experience />
      <Divider />
      <Stack />
      <Divider />
      <Projects />
      <Divider />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default App;
