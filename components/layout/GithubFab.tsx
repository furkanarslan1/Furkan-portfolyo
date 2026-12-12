import { SiGithub } from "react-icons/si";

const GITHUB_URL = "https://github.com/furkanarslan1";

export default function GithubFab() {
  return (
    <a
      href={GITHUB_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub"
      title="GitHub"
      className="md:hidden fixed z-40 right-5 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] flex items-center justify-center w-14 h-14 rounded-full text-white bg-[#1f1e1b]/90 backdrop-blur-md border border-brand/50 shadow-[0_0_20px_2px_rgba(238,132,82,0.35)] active:scale-95 transition-transform"
    >
      <SiGithub size={26} />
    </a>
  );
}
