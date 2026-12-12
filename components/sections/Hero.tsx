import Image from "next/image";
import { type Locale } from "@/app/[lang]/dictionaries";
import HeroTypewriter from "./HeroTypewriter";
import { SiGithub } from "react-icons/si";

const GITHUB_URL = "https://github.com/furkanarslan1";

type HeroDict = {
  greeting: string;
  role: string;
  subtitle: string;
  cta_projects: string;
  cta_contact: string;
};

export default function Hero({
  dict,
  locale,
  heroContent,
}: {
  dict: HeroDict;
  locale: Locale;
  heroContent: Record<string, string> | null;
}) {
  const subtitleKey = locale === 'tr' ? 'subtitleTr' : 'subtitleEn'
  const subtitle = heroContent?.[subtitleKey] || dict.subtitle

  const photoUrl = heroContent?.imageUrl || '/hero.png'

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16"
    >
      {/* Top heading */}
      <div className="relative z-10 text-center mb-12">
        <h1 className="text-3xl sm:text-5xl font-bold text-white mb-3">
          {dict.greeting} Furkan!
        </h1>
        <HeroTypewriter locale={locale} />
      </div>

      {/* Photo + Text row */}
      <div className="relative z-10 w-full max-w-5xl flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Photo */}
        <div className="shrink-0 relative w-64 sm:w-72 aspect-3/4 rounded-3xl overflow-hidden md:mb-8">
          <Image
            src={photoUrl}
            alt="Furkan Arslan"
            fill
            sizes="(max-width: 640px) 256px, 288px"
            className="object-cover object-top"
            priority
          />
        </div>

        {/* Right text */}
        <div className="flex-1 flex flex-col gap-6 text-center md:text-left">
          <div className="animated-border-image rounded-2xl p-5">
            <p className="text-white/70 text-base sm:text-lg leading-relaxed">
              {subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href="#projects"
              className="breathe inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium text-white"
              style={{ background: "transparent" }}
            >
              {dict.cta_projects}
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white/80 hover:text-white border border-white/15 hover:border-brand/60 bg-white/5 transition-colors"
            >
              <SiGithub size={16} />
              github.com/furkanarslan1
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}