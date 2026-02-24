import { motion } from "framer-motion";
import { Download as DownloadIcon, PlayCircle, HardDrive, AlertCircle } from "lucide-react";
import type { DownloadResponse } from "@shared/routes";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AdPlaceholder } from "./AdPlaceholder";

interface DownloadResultsProps {
  result: DownloadResponse;
}

export function DownloadResults({ result }: DownloadResultsProps) {
  if (!result.success || result.error) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl mx-auto mt-8"
      >
        <Card className="glass-panel p-8 text-center border-destructive/20 bg-destructive/5">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h3 className="text-xl font-bold text-foreground mb-2">Extraction Failed</h3>
          <p className="text-muted-foreground">{result.error || "We couldn't extract download links from this URL. Please ensure the link is public and valid."}</p>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6"
    >
      {/* Video Details Card */}
      <Card className="glass-panel overflow-hidden lg:col-span-1 flex flex-col">
        <div className="relative aspect-video w-full bg-secondary">
          {result.thumbnail ? (
            <img 
              src={result.thumbnail} 
              alt={result.title || "Video thumbnail"} 
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <PlayCircle className="w-12 h-12 text-muted-foreground/30" />
            </div>
          )}
          {result.duration && (
            <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-1 rounded text-xs font-mono text-white">
              {result.duration}
            </div>
          )}
        </div>
        <div className="p-5 flex-1 flex flex-col">
          <h3 className="font-bold text-lg line-clamp-2 leading-tight mb-2">
            {result.title || "Video Ready to Download"}
          </h3>
          <p className="text-sm text-muted-foreground mt-auto">
            Select a format from the list to begin your download.
          </p>
        </div>
      </Card>

      {/* Download Links */}
      <div className="lg:col-span-2 space-y-6">
        <Card className="glass-panel p-6">
          <h4 className="text-xl font-display font-bold mb-4 flex items-center gap-2">
            <HardDrive className="w-5 h-5 text-primary" />
            Available Formats
          </h4>
          
          {(!result.downloadLinks || result.downloadLinks.length === 0) ? (
            <div className="p-8 text-center text-muted-foreground border border-dashed rounded-xl">
              No direct links found. The video might be private or unsupported.
            </div>
          ) : (
            <div className="space-y-3">
              {result.downloadLinks.map((link, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-xl bg-secondary/30 hover:bg-secondary/50 border border-border transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary font-bold px-3 py-1.5 rounded-lg text-sm uppercase min-w-[70px] text-center">
                      {link.format}
                    </div>
                    <div>
                      <div className="font-semibold text-foreground">{link.quality}</div>
                      {link.size && <div className="text-xs text-muted-foreground">{link.size}</div>}
                    </div>
                  </div>
                  
                  <Button 
                    asChild 
                    size="sm" 
                    className="hover-elevate bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <a href={link.url} target="_blank" rel="noopener noreferrer" download>
                      <DownloadIcon className="w-4 h-4 mr-2" />
                      Download
                    </a>
                  </Button>
                </motion.div>
              ))}
            </div>
          )}
        </Card>

        {/* Medium Rectangle Ad Placement */}
        <AdPlaceholder type="rectangle" className="mt-8" />
      </div>
    </motion.div>
  );
}
