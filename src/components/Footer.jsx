export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 px-6 border-t border-[var(--hairline)]">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-[var(--caption)]">
        <span>© {year} Ruhi Patil — all rights reserved</span>
      </div>
    </footer>
  );
}