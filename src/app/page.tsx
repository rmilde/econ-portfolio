import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Interests } from "@/components/Interests";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Interests />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
