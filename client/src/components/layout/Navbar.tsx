import { Link } from "wouter";
import { DownloadCloud } from "lucide-react";

export function Navbar() {
  return (
    <header className="w-full border-b border-border/50 bg-background/80 backdrop-blur-xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-primary/10 p-2 rounded-lg group-hover:bg-primary/20 transition-colors">
            <DownloadCloud className="w-6 h-6 text-primary" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-foreground">
            Video<span className="text-gradient">Hub</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link href="/" className="hover:text-foreground transition-colors cursor-pointer">Downloader</Link>
          <Link href="/terms" className="hover:text-foreground transition-colors cursor-pointer">Terms</Link>
          <Link href="/privacy" className="hover:text-foreground transition-colors cursor-pointer">Privacy</Link>
        </nav>
      </div>
    </header>
  );
}
