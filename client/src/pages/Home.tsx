import { motion } from "framer-motion";
import { DownloadForm } from "@/components/DownloadForm";
import { DownloadResults } from "@/components/DownloadResults";
import { SupportedPlatforms } from "@/components/SupportedPlatforms";
import { AdPlaceholder } from "@/components/AdPlaceholder";
import { useProcessDownload } from "@/hooks/use-downloads";

export default function Home() {
  const processDownload = useProcessDownload();

  const handleDownload = (url: string) => {
    processDownload.mutate({ url });
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center">
      {/* Top Leaderboard Ad */}
      <div className="w-full py-6 flex justify-center border-b border-border/30 bg-background/50">
        <AdPlaceholder type="leaderboard" />
      </div>

      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col items-center relative z-10">
        
        {/* Background glow effects */}
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[300px] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 border border-primary/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Free Video Downloader
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-extrabold text-foreground mb-6 leading-tight">
            Download Any Video <br/>
            <span className="text-gradient">Without Limits</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Paste a link from YouTube, TikTok, Instagram, or Twitter and download high-quality MP4 or MP3 files instantly.
          </p>
        </motion.div>

        {/* The Action Form */}
        <DownloadForm 
          onSubmit={handleDownload} 
          isLoading={processDownload.isPending} 
        />

        {/* Dynamic Area: Results or Platforms */}
        {processDownload.data ? (
          <DownloadResults result={processDownload.data} />
        ) : (
          <>
            <SupportedPlatforms />
            
            {/* Features Section to fill space and look trustworthy */}
            <div className="w-full max-w-5xl mx-auto mt-32 grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Lightning Fast", desc: "Our servers process links in milliseconds, giving you direct downloads." },
                { title: "Highest Quality", desc: "Extract videos up to 4K resolution and crystal clear 320kbps audio." },
                { title: "No Watermarks", desc: "Download TikToks and Reels completely free of creator watermarks." }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-panel p-8 rounded-2xl text-center hover-elevate"
                >
                  <h4 className="font-display font-bold text-xl mb-3">{feature.title}</h4>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
