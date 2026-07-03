import AboutSection from '@/components/AboutSection';
import ExperienceSection from '@/components/ExperienceSection';
import SoftwareSection from '@/components/SoftwareSection';
import CertificationsSection from '@/components/CertificationsSection';
import ProjectsSection from '@/components/ProjectsSection';

export default function Home() {
  return (
    <main className="relative bg-paper text-ink">
      <AboutSection />
      <SoftwareSection />
      <ExperienceSection />
      <ProjectsSection />
      <CertificationsSection />
    </main>
  );
}
