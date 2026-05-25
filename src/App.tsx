import React from 'react';
import { GlobalStyles } from '@components/GlobalStyles';
import { Navigation, HeroSection } from '@components/HeroSection';
import { AboutSection } from '@components/AboutSection';
import { AchievementsSection } from '@components/AchievementsSection';
import { SkillsSection } from '@components/SkillsSection';
import { ExperienceSection } from '@components/ExperienceSection';
import { ProjectsSection } from '@components/ProjectsSection';
import { OrganizationsSection } from '@components/OrganizationsSection';
import { Footer } from '@components/Footer';
import { ScrollProgress } from '@components/ScrollProgress';

export default function App() {
  return (
    <div className="antialiased selection:bg-indigo-200 selection:text-indigo-900">
      <GlobalStyles />
      <div className="grain-overlay"></div>
      <ScrollProgress />
      
      <Navigation />

      <main>
        <HeroSection />
        <AboutSection />
        <AchievementsSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <OrganizationsSection />
      </main>
      
      <Footer />
    </div>
  );
}
