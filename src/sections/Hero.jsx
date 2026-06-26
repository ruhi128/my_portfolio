export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-20"
    >
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900">
        Hi, I&apos;m Your Name
      </h1>
      <p className="text-lg md:text-xl text-gray-600 max-w-xl mb-8">
        Full Stack Developer (MERN) building clean, fast, and user-friendly
        web applications.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <a
          href="#projects"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
        >
          View Projects
        </a>
        <a
          href="/RuhiPatil_Resume.pdf"
          className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition-colors"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}