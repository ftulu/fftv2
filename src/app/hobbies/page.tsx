import type { Metadata } from "next";
import Link from "next/link";
import { photos } from "@/content/hobbies";
import { Gallery } from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Off-shift",
  description: "Moments outside work: football, tennis, theater, travel, family and friends.",
};

export default function HobbiesPage() {
  return (
    <div className="py-10 lg:py-16">
      <Link href="/#off-shift" className="font-mono text-xs text-muted hover:text-accent">
        ← Back
      </Link>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight">Off-shift</h1>
      <p className="mb-10 mt-2 text-muted">Some moments from my life outside work: sports, theater, travel, family and friends.</p>
      <Gallery photos={photos} />
    </div>
  );
}
