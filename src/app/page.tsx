import React from 'react'
import Hero from './home/Hero'
import { FloatingNav } from '@/components/ui/floating-navbar'
import { IconHome, IconUser, IconMessage, IconCode } from '@tabler/icons-react'
import About from './home/About'
import Skills from './home/Skills'
import ContactSection from './home/Contact'
import ProjectShowcase from './home/Projects'
import PageShell from './home/PageShell'

const navItems = [
  {
    name: "Home",
    link: "#home",
    icon: <IconHome className="h-4 w-4 text-neutral-500 dark:text-white" />,
  },
  {
    name: "About",
    link: "#about",
    icon: <IconUser className="h-4 w-4 text-neutral-500 dark:text-white" />,
  },
  {
    name: "Skills",
    link: "#skills",
    icon: <IconMessage className="h-4 w-4 text-neutral-500 dark:text-white" />,
  },
  {
    name: "Projects",
    link: "#projects",
    icon: <IconCode className="h-4 w-4 text-neutral-500 dark:text-white" />,
  }
];

const Page = () => (
  <PageShell>
    <main>
      <section id='home' className='w-full h-screen snap-start ph-no-capture'>
        <Hero />
      </section>
      <section id="about" className="h-screen flex items-center justify-center snap-start relative z-10 ph-no-capture">
        <About />
      </section>
      <section id="skills" className="h-screen flex items-center justify-center snap-start relative z-10">
        <Skills />
      </section>
      <section id="projects" className="h-screen flex items-center justify-center snap-start relative z-10">
        <ProjectShowcase />
      </section>
      <section className="h-screen flex items-center justify-center snap-start relative z-10">
        <ContactSection />
      </section>
    </main>

    <div className='absolute top-0 left-0 w-full'>
      <FloatingNav navItems={navItems} />
    </div>
  </PageShell>
)

export default Page
