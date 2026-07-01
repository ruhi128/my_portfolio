const skills = {
  Languages: ["C", "C++", "Java", "Python", "SQL"],
  Frontend: ["React.js", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
  Backend: ["Node.js", "Express.js"],
  "Tools & Frameworks": ["VS Code", "GitHub", "Postman"],
};

const stats = [
  { value: "9.118", label: "CGPA" },
  { value: "4", label: "Projects shipped" },
  { value: "25", label: "LeetCode solved" },
  { value: "2027", label: "Graduating" },
];

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-baseline gap-3 mb-14">
          <span className="font-mono text-sm text-[var(--pine)]">~/about</span>
          <div className="flex-1 h-px bg-[var(--hairline)]" />
        </div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          <div className="md:col-span-3">
            <h2 className="text-2xl font-bold text-[var(--ink)] mb-5">
              A bit about me
            </h2>
            <div className="space-y-4 text-[var(--ink-soft)] leading-relaxed">
              <p>
                I&apos;m a 4th-year Computer Engineering student at Usha Mittal
                Institute of Technology (SNDT), pursuing a minor in Embedded
                Systems, with a current GPA of 9.118.
              </p>
              <p>
                I&apos;m skilled in web and app development, object-oriented
                programming, and data structures &amp; algorithms. I&apos;ve
                built full-stack web applications and an Android app, and I&apos;m
                currently sharpening my problem-solving skills on LeetCode
                alongside my project work.
              </p>
              <p>
                I&apos;m detail-oriented and analytical, and I enjoy taking a
                project from idea to a fully working product across the stack
                — frontend, backend, and database.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[var(--hairline)] mt-10 border border-[var(--hairline)]">
              {stats.map((s) => (
                <div key={s.label} className="bg-[var(--card)] p-4">
                  <div className="font-mono text-xl font-bold text-[var(--pine)]">{s.value}</div>
                  <div className="text-xs text-[var(--caption)] mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-xs text-[var(--caption)] uppercase tracking-wider mb-4">stack.json</p>
            <div className="border border-[var(--hairline)] bg-[var(--card)] p-5 space-y-5 mb-8">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <p className="font-mono text-xs text-[var(--caption)] mb-2">{category}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {items.map((s) => (
                      <span
                        key={s}
                        className="font-mono text-xs bg-[var(--pine-soft)] text-[var(--pine)] px-2 py-1"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="font-mono text-xs text-[var(--caption)] uppercase tracking-wider mb-4">education.log</p>
            <div className="space-y-4">
              <div className="border-l-2 border-[var(--pine)] pl-4">
                <p className="font-medium text-[var(--ink)] text-sm">Usha Mittal Institute of Technology, SNDT</p>
                <p className="text-xs text-[var(--caption)] font-mono mt-0.5">B.Tech, Computer Engineering · 2023–2027</p>
                <p className="text-xs text-[var(--caption)] font-mono">GPA: 9.118</p>
              </div>
              <div className="border-l-2 border-[var(--hairline)] pl-4">
                <p className="font-medium text-[var(--ink)] text-sm">Don Bosco, Navi Mumbai</p>
                <p className="text-xs text-[var(--caption)] font-mono mt-0.5">CBSE HSC, PCM · 2020–2022</p>
                <p className="text-xs text-[var(--caption)] font-mono">81.2%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}