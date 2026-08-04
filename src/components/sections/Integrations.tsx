"use client";

import { motion } from "framer-motion";

const connectors = [
  "Facebook Lead Ads",
  "IndiaMART",
  "99acres",
  "Housing.com",
  "MagicBricks",
  "JustDial",
  "Google Ads",
  "Zapier",
  "WhatsApp Business",
  "Shopify"
];

// Duplicate for seamless looping
const duplicatedConnectors = [...connectors, ...connectors, ...connectors];

export function Integrations() {
  return (
    <section id="integrations" className="py-24 bg-muted/30 overflow-hidden border-y border-border/50">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 mb-12 text-center"
      >
        <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-4">
          Connect once. <br className="md:hidden" /> Get leads from everywhere.
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          OrbitCRM natively integrates with your favorite platforms. Automatically pull in leads from real estate portals, social media, and B2B directories in real-time.
        </p>
      </motion.div>

      <div className="relative w-full flex overflow-hidden">
        {/* Left/Right Fade Gradients */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 hidden md:block" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 hidden md:block" />
        
        <motion.div
          className="flex gap-6 items-center whitespace-nowrap"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 30, // Adjust speed here
            repeat: Infinity,
          }}
        >
          {duplicatedConnectors.map((connector, i) => (
            <div
              key={i}
              className="px-8 py-4 bg-card border border-border/50 rounded-full shadow-sm flex items-center justify-center font-medium text-foreground hover:border-brand-500/50 transition-colors"
            >
              {connector}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
