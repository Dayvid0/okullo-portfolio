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
import { PROFILE } from "@/content/profile";

export default function HomePage() {
  const { identity, socials } = PROFILE;

  return (
    <MatrixControlProvider>
      <MatrixBackdrop />
      <HudHeader />
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <CoreSpecsSection />
        <ProjectsSection />
        <EducationStrip />
        <TerminalSection />
        <ExperienceSection />
        <UplinkSection />
      </main>
      <footer className="relative z-10 px-4 pb-12 sm:px-6">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 border-t border-[rgba(56,189,248,0.18)] pt-6 font-mono text-xs text-[#CBD5E1] sm:flex-row">
          <span>
            [ {identity.name.toUpperCase()} ] · {identity.location.toUpperCase()}
          </span>
          <div className="flex flex-wrap items-center gap-5">
            {socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-[#CBD5E1] transition-colors hover:text-[#00E5FF]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
      <TerminalModal />
    </MatrixControlProvider>
  );
}
