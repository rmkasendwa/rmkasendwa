'use client';

import { useState } from 'react';
import './hero-polish.css';
import { LanguageProvider, useTranslation, type InitialLanguage } from '@/i18n/provider';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ScrollToTop from '@/components/scroll-to-top';
import { useScrollReveal } from './scroll-reveal';
import GithubActivity from './github-activity';
import PortfolioExtras from './portfolio-extras';
import AIEngineering from './ai-engineering';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Experience from '@/components/sections/experience';
import Education from '@/components/sections/education';
import Projects from '@/components/sections/projects';
import Milestones from '@/components/sections/milestones';
import Notes from '@/components/sections/notes';
import Contact from '@/components/sections/contact';

export default function Home(props: InitialLanguage) {
  return (
    <LanguageProvider {...props}>
      <Portfolio />
    </LanguageProvider>
  );
}

function Portfolio() {
  useScrollReveal();

  const [drawerOpen, setDrawerOpen] = useState(false);
  const { t } = useTranslation();

  return (
    <>
      <Header drawerOpen={drawerOpen} setDrawerOpen={setDrawerOpen} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Education />
        <Projects />
        <AIEngineering />
        <PortfolioExtras />
        <GithubActivity />
        <Milestones />
        <Notes />
        <Contact />
      </main>
      <ScrollToTop drawerOpen={drawerOpen} label={t('navigation.top')} />
      <Footer />
    </>
  );
}
