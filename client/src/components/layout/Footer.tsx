import { Link } from "wouter";
import { DownloadCloud } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border/50 bg-card/30 mt-24 pb-24"> {/* pb-24 leaves room for anchor ad */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer mb-4 inline-flex">
              <DownloadCloud className="w-6 h-6 text-primary" />
              <span className="font-display font-bold text-xl tracking-tight text-foreground">
                Video<span className="text-primary">Hub</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              The fastest, most reliable tool to download videos from your favorite social media platforms. High quality, totally free.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/terms" className="hover:text-primary transition-colors cursor-pointer">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</Link></li>
              <li><Link href="/copyright" className="hover:text-primary transition-colors cursor-pointer">Copyright/DMCA</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-foreground mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors cursor-pointer">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors cursor-pointer">FAQ</a></li>
              <li><a href="#" className="hover:text-primary transition-colors cursor-pointer">API Access</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/50 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} VideoHub. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground/50 max-w-xl text-center md:text-right">
            VideoHub does not host any pirated or copyright content on its server. All videos are downloaded directly from their respective CDN servers.
          </p>
        </div>
      </div>
    </footer>
  );
}
