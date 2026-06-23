import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhatIs from "@/components/WhatIs";
import HowItWorks from "@/components/HowItWorks";
import FounderTesting from "@/components/FounderTesting";
import OneButtonExecution from "@/components/OneButtonExecution";
import LivePreview from "@/components/LivePreview";
import ChatIntelligence from "@/components/ChatIntelligence";
import AutonomousDevelopment from "@/components/AutonomousDevelopment";
import Roadmap from "@/components/Roadmap";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 bg-radial-glow" />
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern bg-[size:64px_64px] opacity-40"
        aria-hidden
      />
      <Navbar />
      <main>
        <Hero />
        <WhatIs />
        <HowItWorks />
        <FounderTesting />
        <OneButtonExecution />
        <LivePreview />
        <ChatIntelligence />
        <AutonomousDevelopment />
        <Roadmap />
        <Waitlist />
      </main>
      <Footer />
    </>
  );
}
