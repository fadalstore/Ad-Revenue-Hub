import { motion } from "framer-motion";

export default function Privacy() {
  return (
    <div className="min-h-screen max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="prose prose-invert prose-cyan max-w-none"
      >
        <h1 className="text-4xl font-display font-bold mb-8">Privacy Policy</h1>
        
        <div className="glass-panel p-8 rounded-2xl space-y-6 text-muted-foreground leading-relaxed">
          <p>Last updated: {new Date().toLocaleDateString()}</p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">1. Information We Collect</h2>
          <p>We believe in privacy first. Our service does not require registration. We only collect standard server log information, which includes IP addresses, browser types, internet service providers (ISPs), referring/exit pages, and date/time stamps.</p>
          
          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">2. Advertising (Google AdSense)</h2>
          <p>We use third-party advertising companies, specifically Google AdSense, to serve ads when you visit our website. These companies may use information (not including your name, address, email address, or telephone number) about your visits to this and other websites in order to provide advertisements about goods and services of interest to you.</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Google, as a third-party vendor, uses cookies to serve ads on our site.</li>
            <li>Google's use of the DART cookie enables it to serve ads to our users based on their visit to our sites and other sites on the Internet.</li>
            <li>Users may opt out of the use of the DART cookie by visiting the Google ad and content network privacy policy.</li>
          </ul>

          <h2 className="text-2xl font-bold text-foreground mt-8 mb-4">3. Data Retention</h2>
          <p>We do not store the media files you download on our servers. The videos and audio files are processed in real-time and passed directly to you from the original source. We log URLs processed strictly for analytics and abuse prevention, but these are routinely purged.</p>
        </div>
      </motion.div>
    </div>
  );
}
