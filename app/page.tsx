import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Features from "@/components/Features";
// import UseCases from "@/components/UseCases";
import CodeSetup from "@/components/CodeSetup";
// import LiveConsole from "@/components/LiveConsole";
import Comparison from "@/components/Comparison";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Features />
        {/* <UseCases /> */}
        <CodeSetup />
        {/* <LiveConsole /> */}
        <Comparison />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
