import { motion } from "framer-motion";

export default function Terms() {
  return (
    <div className="min-h-screen max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="prose prose-invert prose-cyan max-w-none"
      >
        <h1 className="text-4xl font-display font-bold mb-8">Terms of Service</h1>
        
        <div className="glass-panel p-8 rounded-2xl space-y-6 text-muted-foreground leading-relaxed">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Acceptance of Terms</h2>
          <p>By accessing and using VideoHub, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use our service.</p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Use License</h2>
          <p>VideoHub is a utility designed to allow users to download videos for offline personal use. You agree to use this service only for downloading content to which you hold the copyright, or content which is in the public domain, or content for which you have explicit permission from the copyright holder.</p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Disclaimer</h2>
          <p>The materials on VideoHub's website are provided on an 'as is' basis. VideoHub makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">4. Limitations</h2>
          <p>In no event shall VideoHub or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on VideoHub's website.</p>
        </div>
      </motion.div>
    </div>
  );
}
