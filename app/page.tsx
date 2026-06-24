import NetworkGrid from "@/components/NetworkGrid";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Experience from "@/components/Experience";
import Expertise from "@/components/Expertise";
import Certifications from "@/components/Certifications";
import Projects from "@/components/Projects";
import Labs from "@/components/Labs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <NetworkGrid />
      <Header />
      <main className="relative z-10">
        <Hero />
        <Journey />
        <Experience />
        <Expertise />
        <Certifications />
        <Projects />
        <Labs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
