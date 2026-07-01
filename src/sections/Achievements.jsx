const achievements = [
  {
    title: "Smart India Hackathon — 2nd Place",
    org: "Internal Round, UMIT SNDT",
    date: "2025",
    type: "hackathon",
  },
  {
    title: "HACKX 3.0 — 24-Hour Hackathon",
    org: "GDG UMIT & GDG NMIMS",
    date: "Feb 2025",
    type: "hackathon",
  },
  {
    title: "3-Day Drone Technology Workshop",
    org: "UMIT, SNDT",
    date: "Nov 2024",
    type: "workshop",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-3 mb-14">
          <span className="font-mono text-sm text-[var(--pine)]">~/achievements</span>
          <div className="flex-1 h-px bg-[var(--hairline)]" />
        </div>

        <h2 className="text-2xl font-bold text-[var(--ink)] mb-10">Achievements &amp; activities</h2>

        <div className="grid md:grid-cols-3 gap-px bg-[var(--hairline)] border border-[var(--hairline)] mb-10">
          {achievements.map((a, i) => (
            <div key={i} className="bg-[var(--card)] p-6">
              <span className="font-mono text-[11px] text-[var(--pine)] uppercase tracking-wider">
                {a.type}
              </span>
              <h3 className="font-semibold text-[var(--ink)] mt-3 mb-2 leading-snug">{a.title}</h3>
              <p className="text-sm text-[var(--ink-soft)]">{a.org}</p>
              <p className="font-mono text-xs text-[var(--caption)] mt-2">{a.date}</p>
            </div>
          ))}
        </div>

        <div className="border border-[var(--hairline)] bg-[var(--card)] p-6 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="font-semibold text-[var(--ink)] mb-1">Currently practicing DSA</h3>
            <p className="text-sm text-[var(--ink-soft)]">
              Sharpening problem-solving skills on LeetCode alongside project work.
            </p>
          </div>
          <a
            href="https://leetcode.com/your-username"
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs font-medium px-4 py-2 border border-[var(--pine)] text-[var(--pine)] hover:bg-[var(--pine)] hover:text-[var(--paper)] transition-colors whitespace-nowrap"
          >
            view leetcode →
          </a>
        </div>
      </div>
    </section>
  );
}