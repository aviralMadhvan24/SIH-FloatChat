export default function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-sm text-foreground/70 flex flex-col md:flex-row items-center justify-between gap-3">
        <p className="text-center md:text-left">© {new Date().getFullYear()} FloatChat · Ministry of Earth Sciences (MoES)</p>
        <nav className="flex items-center gap-4">
          <a href="#terms" className="hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ring-offset-background rounded">Terms</a>
          <a href="#privacy" className="hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ring-offset-background rounded">Privacy</a>
          <a href="#compliance" className="hover:text-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ring-offset-background rounded">Govt. Compliance</a>
        </nav>
      </div>
    </footer>
  );
}
