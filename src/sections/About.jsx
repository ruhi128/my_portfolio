const skills = {
  Languages: ["JavaScript", "Java", "Python"],
  Frontend: ["React", "Next.js", "Tailwind CSS"],
  Backend: ["Node.js", "Express"],
  Database: ["MongoDB", "MySQL"],
  Tools: ["Git", "Postman", "VS Code"],
};

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-gray-900">About Me</h2>
      <p className="text-gray-600 mb-10 leading-relaxed">
        Write 2-3 sentences here: your background, what you&apos;re
        studying, and what kind of role you&apos;re looking for. Mention your
        MERN experience and what excites you about building software.
      </p>

      <h3 className="text-xl font-semibold mb-4 text-gray-900">Skills</h3>
      <div className="grid sm:grid-cols-2 gap-6">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <p className="font-medium mb-2 text-gray-800">{category}</p>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span
                  key={s}
                  className="bg-blue-50 text-blue-700 text-sm px-3 py-1 rounded-full"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}