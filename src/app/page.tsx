import About from "@/components/About";
import ClientsStrip from "@/components/ClientsStrip";
import Contact from "@/components/Contact";
import CtaBand from "@/components/CtaBand";
import Faq from "@/components/Faq";
import Featured from "@/components/Featured";
import Hero from "@/components/Hero";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Results from "@/components/Results";
import Reviews from "@/components/Reviews";
import { AfterLaunch, Compare, Pitfalls, Prepare, WhyCode, Zone } from "@/components/Sections";
import Services from "@/components/Services";
import SimulatorSection from "@/components/SimulatorSection";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientsStrip />
      <Reviews />
      <About />
      <Services />
      <Projects />
      <Results />
      <Featured />
      <Process />
      {/* Pricing hidden temporarily because it is not working. */}
      <SimulatorSection />
      <AfterLaunch />
      <WhyCode />
      <Compare />
      <Prepare />
      <Pitfalls />
      <Zone />
      <Faq />
      <Contact />
      <CtaBand />
    </>
  );
}
