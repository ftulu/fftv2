import { toolkit } from "@/content/profile";
import { Section } from "./Section";

export function Toolkit() {
  const width = Math.max(...toolkit.map((t) => t.key.length)) + 1;
  return (
    <Section id="toolkit">
      <div className="overflow-hidden rounded-xl border border-ink/80 bg-ink font-mono text-[13px] leading-relaxed text-bone">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
          <span className="size-2.5 rounded-full bg-white/20" />
        </div>
        <pre className="overflow-x-auto p-5">
          <span className="text-[#7fd1b4]">fft@istanbul</span>:<span className="text-white/60">~</span>$ fft --toolkit{"\n\n"}
          {toolkit.map((t) => (
            <span key={t.key}>
              <span className="text-[#7fd1b4]">{t.key.padEnd(width)}</span>
              {t.values.join(" · ")}
              {"\n"}
            </span>
          ))}
          {"\n"}
          <span className="text-white/50"># status: all systems operational</span>
        </pre>
      </div>
    </Section>
  );
}
