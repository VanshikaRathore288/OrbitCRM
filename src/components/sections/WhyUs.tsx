"use client";

import { motion } from "framer-motion";
import { Zap, Lock, Headphones, Globe } from "lucide-react";

const benefits = [
  {
    icon: Zap,
    title: "Lightning Fast Performance",
    description: "Built on modern edge infrastructure. Experience sub-second load times and real-time updates across the entire platform.",
  },
  {
    icon: Lock,
    title: "Bank-Grade Security",
    description: "Your data is encrypted at rest and in transit. Role-based access control and comprehensive audit logs keep you compliant.",
  },
  {
    icon: Headphones,
    title: "24/7 Priority Support",
    description: "Our dedicated customer success team is available around the clock to help you with onboarding, training, and troubleshooting.",
  },
  {
    icon: Globe,
    title: "Scale Globally",
    description: "Multi-currency invoicing, localization, and a globally distributed CDN ensure your operations run smoothly anywhere in the world.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function WhyUs() {
  return (
    <section id="why-us" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <h2 className="font-outfit text-3xl md:text-5xl font-bold mb-6">
            Why growing enterprises choose <span className="text-brand-500">OrbitCRM</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't just provide software; we provide a scalable infrastructure for your entire business operations.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {benefits.map((benefit, i) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-card border border-border/50 rounded-2xl p-8 hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/5 transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center mb-6 group-hover:bg-brand-500/10 group-hover:text-brand-500 transition-colors">
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-xl mb-3 text-foreground">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
        
        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-border/50"
        >
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold font-outfit text-brand-500 mb-2">99.9%</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Uptime SLA</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold font-outfit text-foreground mb-2">10k+</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold font-outfit text-foreground mb-2">$2B+</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Invoices Processed</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold font-outfit text-foreground mb-2">24/7</div>
            <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Support</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
