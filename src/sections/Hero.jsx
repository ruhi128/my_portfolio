export default function Hero() {
  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-5xl font-bold mb-4">Hi, I am Your Name</h1>
      <p className="text-xl text-gray-600 max-w-xl mb-8">
        Full Stack Developer (MERN) building clean, fast web applications.
      </p>
      <div className="flex gap-4">
        <a href="#projects" className="bg-blue-600 text-white px-6 py-3 rounded-lg">
          View Projects
        </a>
        <a href="/resume.pdf" className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg">
          Download Resume
        </a>
      </div>
    </section>
  );
}
