import './App.css'
import { About, Contact, Footer, Header, Portfolio, Metrics, ExperienceLogos, Focus, Resume, Recommendations, Publications, CommandPalette } from './components'
import Resources from './components/Resources'
import type { Command } from './components/CommandPalette'
import { profile, projects, publications } from './data/portfolio'
import { useScrollReveal, useCommandPalette } from './hooks'

const NAV_COMMANDS: Command[] = [
  { label: 'Work', group: 'Section', href: '#work' },
  { label: 'Experience', group: 'Section', href: '#experience' },
  { label: 'Publications', group: 'Section', href: '#publications' },
  { label: 'Resources', group: 'Section', href: '#resources' },
  { label: 'Recommendations', group: 'Section', href: '#recommendations' },
  { label: 'About', group: 'Section', href: '#about' },
  { label: 'Contact', group: 'Section', href: '#contact' },
]

function App() {
  useScrollReveal();
  const { open, setOpen } = useCommandPalette();

  const commands: Command[] = [
    ...NAV_COMMANDS,
    ...projects.filter((p) => p.href).map((p) => ({ label: p.title, group: 'Project', href: p.href as string })),
    ...publications.map((w) => ({ label: w.title, group: 'Publication', href: w.href })),
    { label: 'LinkedIn', group: 'Link', href: profile.linkedin },
    { label: 'GitHub', group: 'Link', href: profile.github },
    { label: 'X', group: 'Link', href: profile.x },
    { label: 'Email me', group: 'Link', href: `mailto:${profile.email}` },
  ];

  return (
    <div>
      <a className="skip" href="#main">Skip to content</a>
      <Header onOpenPalette={() => setOpen(true)} />
      <main id="main">
        <ExperienceLogos />
        <Metrics />
        <Focus />
        <Portfolio />
        <Resume />
        <Publications />
        <Resources />
        <Recommendations />
        <About />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={open} onClose={() => setOpen(false)} commands={commands} />
    </div>
  )
}

export default App
