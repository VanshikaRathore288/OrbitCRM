"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Zap, Lock, Headphones, Globe } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  const statsRef = useRef<HTMLDivElement>(null);
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // GSAP counter animation for stats
  useEffect(() => {
    const ctx = gsap.context(() => {
      const stats = [
        { end: 99.9, suffix: "%", decimals: 1 },
        { end: 10, suffix: "k+", decimals: 0 },
        { end: 2, suffix: "B+", prefix: "$", decimals: 0 },
        { end: 24, suffix: "/7", decimals: 0 },
      ];

      countRefs.current.forEach((el, i) => {
        if (!el) return;
        const stat = stats[i];
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.end,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 80%",
            once: true,
          },
          onUpdate() {
            const formatted =
              stat.decimals > 0
                ? obj.val.toFixed(stat.decimals)
                : Math.floor(obj.val).toString();
            el.textContent = `${stat.prefix ?? ""}${formatted}${stat.suffix}`;
          },
        });
      });
    }, statsRef);

    return () => ctx.revert();
  }, []);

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
        
        {/* Stats Section — GSAP counter animation */}
        <div
          ref={statsRef}
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t border-border/50"
        >
          {[
            { label: "Uptime SLA", color: "text-brand-500" },
            { label: "Active Users", color: "text-foreground" },
            { label: "Invoices Processed", color: "text-foreground" },
            { label: "Support", color: "text-foreground" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className={`text-4xl md:text-5xl font-bold font-outfit ${stat.color} mb-2`}>
                <span
                  ref={(el) => { countRefs.current[i] = el; }}
                >
                  {["99.9%", "10k+", "$2B+", "24/7"][i]}
                </span>
              </div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
