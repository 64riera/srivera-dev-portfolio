import { Footer } from "@/components/layout/Footer/Footer";
import { ProjectsHeader } from "@/components/projects/ProjectsHeader/ProjectsHeader";

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <ProjectsHeader />
      {children}
      <Footer />
    </>
  );
}
