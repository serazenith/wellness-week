import Footer from "@/components/Footer";
import Header, { type NavItem } from "@/components/Header";
import HabitTracker from "@/components/HabitTracker";

const NAV_LINKS: NavItem[] = [
  { href: "#habits", label: "Habits" },
  { href: "#week", label: "Week" },
  { href: "#tips", label: "Tips" },
  { href: "#stats", label: "Stats" },
];

// Replace with your real repository URL and name before submitting.
const REPO_URL = "https://github.com/your-username/wellness-week";
const AUTHOR = "[Your Name]";

export default function Home() {
  return (
    <>
      {/* ambient background glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 size-[36rem] rounded-full bg-lime/[0.07] blur-3xl" />
        <div className="absolute -right-40 top-1/3 size-[32rem] rounded-full bg-lavender/[0.06] blur-3xl" />
      </div>

      <Header links={NAV_LINKS} />

      <main id="main" className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-10 lg:px-8">
        <HabitTracker />
      </main>

      <Footer repoUrl={REPO_URL} author={AUTHOR} />
    </>
  );
}
