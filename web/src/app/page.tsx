import { Nav } from "@/components/layout/Nav/Nav";
import { Footer } from "@/components/layout/Footer/Footer";
import { Hero } from "@/components/sections/Hero/Hero";
import { Marquee } from "@/components/sections/Marquee/Marquee";
import { About } from "@/components/sections/About/About";
import { Experience } from "@/components/sections/Experience/Experience";
import { Project } from "@/components/sections/Project/Project";
import { Stack } from "@/components/sections/Stack/Stack";
import { Education } from "@/components/sections/Education/Education";
import { Contact } from "@/components/sections/Contact/Contact";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Project />
      <Stack />
      <Education />
      <Contact />
      <Footer />
    </>
  );
}
