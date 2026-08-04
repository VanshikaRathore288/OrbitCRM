"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Users, FileText } from "lucide-react";
import Link from "next/link";

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
};

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-brand-500/20 rounded-full blur-[120px] -z-10 mix-blend-screen opacity-50 animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px] -z-10 mix-blend-screen opacity-50" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Copy Column */}
        <div className="flex flex-col items-start text-left z-10">
          <motion.div
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 text-brand-500 text-sm font-medium mb-6 border border-brand-500/20"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
            </span>
            Meet the New OrbitCRM 2.0
          </motion.div>

          <motion.h1
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="font-outfit text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6"
          >
            The Only CRM Your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-indigo-400">
              Enterprise Needs.
            </span>
          </motion.h1>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed"
          >
            Manage leads, automate HR workflows, and streamline invoicing from one unified, lightning-fast platform. Connect once, scale infinitely.
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-brand-600 text-white text-base font-semibold hover:bg-brand-500 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group shadow-lg shadow-brand-500/25"
            >
              Start Free Trial
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-muted text-foreground text-base font-semibold hover:bg-muted-foreground/20 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
            >
              Book a Demo
            </Link>
          </motion.div>
        </div>

        {/* Visual Mockup Column */}
        <motion.div
          custom={5}
          initial={{ opacity: 0, scale: 0.95, x: 50 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] as const }}
          className="relative w-full h-[500px] lg:h-[600px] z-10 hidden md:block"
        >
          {/* Abstract Dashboard UI Mockup */}
          <div className="absolute inset-0 bg-card border border-border/50 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
            <div className="h-12 border-b border-border/50 flex items-center px-4 gap-2 bg-muted/30">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            
            <div className="flex-1 p-6 grid grid-cols-3 gap-6">
              {/* Sidebar */}
              <div className="col-span-1 border-r border-border/50 flex flex-col gap-4 pr-6">
                <div className="font-outfit font-bold text-foreground text-xl mb-4">OrbitHQ</div>
                <div className="flex items-center gap-3 text-brand-400 p-2 rounded-lg bg-brand-500/10 font-medium text-sm">
                  <BarChart3 size={18} /> Dashboard
                </div>
                <div className="flex items-center gap-3 text-muted-foreground p-2 rounded-lg hover:bg-muted/50 font-medium text-sm transition-colors">
                  <Users size={18} /> Customers
                </div>
                <div className="flex items-center gap-3 text-muted-foreground p-2 rounded-lg hover:bg-muted/50 font-medium text-sm transition-colors">
                  <FileText size={18} /> Invoices
                </div>
              </div>
              
              {/* Main Area */}
              <div className="col-span-2 flex flex-col gap-6">
                <div className="flex justify-between items-center">
                  <div className="text-lg font-bold text-foreground">Revenue</div>
                  <div className="px-3 py-1 bg-brand-500/20 text-brand-500 text-xs font-semibold rounded-full border border-brand-500/30">Last 7 Days</div>
                </div>
                
                {/* Chart Mockup */}
                <div className="h-48 w-full border border-border/50 rounded-xl flex items-end p-4 gap-3 relative overflow-hidden bg-muted/10">
                  {[40, 70, 45, 90, 65, 100, 80].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: 1 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                      className="flex-1 bg-gradient-to-t from-brand-600 to-brand-400 rounded-t-sm"
                    />
                  ))}
                </div>

                {/* List Mockup */}
                <div className="flex flex-col gap-3">
                  {[
                    { name: "Acme Corp", amount: "+$12,500" },
                    { name: "Stark Industries", amount: "+$4,200" },
                    { name: "Wayne Ent", amount: "+$9,850" }
                  ].map((item, i) => (
                    <div key={i} className="h-12 w-full border border-border/50 rounded-lg flex items-center px-4 justify-between bg-muted/10 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-brand-500/20 text-brand-500 flex items-center justify-center font-bold text-xs">
                          {item.name[0]}
                        </div>
                        <div className="text-sm font-semibold text-foreground">{item.name}</div>
                      </div>
                      <div className="text-sm font-bold text-green-500">{item.amount}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating UI Elements */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="absolute -right-8 top-1/4 bg-card border border-border/50 p-4 rounded-xl shadow-xl flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
              <ArrowRight size={20} className="-rotate-45" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Conversion Rate</div>
              <div className="font-bold text-xl">+24.5%</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
