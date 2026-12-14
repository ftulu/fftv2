import { Hero } from "@/components/Hero";
import { ChangeLog } from "@/components/ChangeLog";
import { Projects } from "@/components/Projects";
import { Activity, OffShift, Reading } from "@/components/LiveSections";

export default function Home() {
  return (
    <>
      <Hero />
      <ChangeLog />
      <Projects />
      <Reading />
      <OffShift />
      <Activity />
    </>
  );
}
