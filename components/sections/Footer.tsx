export function Footer() {
  return (
    <footer className="mx-auto w-[min(1100px,92%)] py-12">
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-base/40 p-4">
        <div className="text-sm opacity-70">© {new Date().getFullYear()} Futuristic Portfolio</div>
        <div className="flex items-center gap-3 text-sm opacity-80">
          <a href="#" className="hover:underline">GitHub</a>
          <a href="#" className="hover:underline">Twitter</a>
          <a href="#" className="hover:underline">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}




