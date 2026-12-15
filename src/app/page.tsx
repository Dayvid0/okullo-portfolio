import { MatrixControlProvider } from "@/components/MatrixControlContext";
import { MatrixBackdrop } from "@/components/three/MatrixBackdrop";
import { HudHeader } from "@/components/HudHeader";
import { HeroSection } from "@/components/HeroSection";
import { CoreSpecsSection } from "@/components/CoreSpecsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationStrip } from "@/components/EducationStrip";
import {
  TerminalModal,
  TerminalSection,
} from "@/components/SentientTerminal";
import { ExperienceSection } from "@/components/ExperienceSection";
import { UplinkSection } from "@/components/UplinkSection";

export default function HomePage() {
  return (
    <MatrixControlProvider>
      <MatrixBackdrop />
      <HudHeader />
      <main className="relative z-10">
        <HeroSection />
        <CoreSpecsSection />
        <ProjectsSection />
        <EducationStrip />
        <TerminalSection />
        <ExperienceSection />
        <UplinkSection />
      </main>
      <TerminalModal />
    </MatrixControlProvider>
  );
}
