import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {AboutEducationSection} from './components/AboutEducationSection';
import {SkillsSection} from './components/SkillsSection';
import {ProjectsSection} from './components/ProjectsSection';
import {ResumeContactSection} from './components/ResumeContactSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100">
      <Navbar />
      <main>
        <HeroSection />
        <AboutEducationSection />
        <SkillsSection />
        <ProjectsSection />
        <ResumeContactSection />
      </main>
    </div>
  );
}
