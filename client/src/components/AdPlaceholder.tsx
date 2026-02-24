import { useState } from "react";
import { X, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AdPlaceholderProps {
  type: "leaderboard" | "rectangle" | "anchor";
  className?: string;
}

export function AdPlaceholder({ type, className = "" }: AdPlaceholderProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  // Dimensions based on standard AdSense sizes
  const styles = {
    leaderboard: "w-full max-w-[728px] h-[90px] mx-auto",
    rectangle: "w-[300px] h-[250px] mx-auto",
    anchor: "fixed bottom-0 left-0 w-full h-[90px] z-50 shadow-2xl border-t border-border/50 backdrop-blur-xl bg-background/95",
  };

  const adContent = (
    <div className={`relative flex flex-col items-center justify-center bg-secondary/30 border border-dashed border-border/50 overflow-hidden ${styles[type]} ${className}`}>
      {/* Ad Badge */}
      <div className="absolute top-0 right-0 bg-background/80 text-muted-foreground text-[10px] px-1.5 py-0.5 rounded-bl flex items-center gap-1">
        <span>Ad</span>
        <Info className="w-3 h-3" />
      </div>

      <span className="text-muted-foreground/60 font-medium text-sm">
        Advertisement
      </span>
      <span className="text-muted-foreground/40 text-xs mt-1">
        AdSense {type === 'leaderboard' ? '728x90' : type === 'rectangle' ? '300x250' : 'Anchor'} Placeholder
      </span>

      {/* Close button for anchor ads */}
      {type === "anchor" && (
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-background/50 hover:bg-background text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close Advertisement"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );

  if (type === "anchor") {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        >
          {adContent}
        </motion.div>
      </AnimatePresence>
    );
  }

  return adContent;
}
