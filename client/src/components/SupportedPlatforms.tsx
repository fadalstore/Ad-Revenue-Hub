import { motion } from "framer-motion";
import { Youtube, Instagram, Twitter, Facebook, Twitch } from "lucide-react";
// Using lucide generic icons where brand icons aren't available, but styling them distinctively
import { SiTiktok } from "react-icons/si"; 

const platforms = [
  { name: "YouTube", icon: Youtube, color: "text-red-500", bg: "bg-red-500/10" },
  { name: "TikTok", icon: SiTiktok, color: "text-white", bg: "bg-white/10" },
  { name: "Instagram", icon: Instagram, color: "text-pink-500", bg: "bg-pink-500/10" },
  { name: "Twitter / X", icon: Twitter, color: "text-blue-400", bg: "bg-blue-400/10" },
  { name: "Facebook", icon: Facebook, color: "text-blue-600", bg: "bg-blue-600/10" },
  { name: "Twitch", icon: Twitch, color: "text-purple-500", bg: "bg-purple-500/10" },
];

export function SupportedPlatforms() {
  return (
    <div className="w-full max-w-5xl mx-auto mt-20 text-center">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-8">
        Supported Platforms
      </h3>
      
      <div className="flex flex-wrap justify-center gap-4 md:gap-8">
        {platforms.map((platform, i) => {
          const Icon = platform.icon;
          return (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="flex items-center gap-3 px-4 py-2 rounded-full glass-panel hover:border-primary/50 transition-colors cursor-default"
            >
              <div className={`p-2 rounded-full ${platform.bg}`}>
                <Icon className={`w-5 h-5 ${platform.color}`} />
              </div>
              <span className="font-medium text-foreground/80">{platform.name}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
