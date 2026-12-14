import { Hero } from "@/components/Hero";
import { ChangeLog } from "@/components/ChangeLog";
import { Projects } from "@/components/Projects";
import { Toolkit } from "@/components/Toolkit";
import { About } from "@/components/About";
import { Activity, OffShift, Reading } from "@/components/LiveSections";

export default function Home() {
  return (
    <>
      <Hero />
      <ChangeLog />
      <Projects />
      <Toolkit />
      <About />
      <Reading />
      <OffShift />
      <Activity />
    </>
  );
}
