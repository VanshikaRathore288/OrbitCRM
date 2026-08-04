"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Target, Users, Receipt } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    id: "lead-management",
    title: "Lead Management",
    description:
      "Capture, track, and convert leads from multiple sources in real-time. Automatically route leads to the right sales reps and never miss an opportunity with our intelligent follow-up reminders.",
    icon: Target,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    visual: (
      <div className="w-full h-full flex flex-col gap-4 bg-card border border-border/50 rounded-xl p-6 shadow-xl">
        <div className="flex justify-between items-center pb-4 border-b border-border/50">
          <div className="text-lg font-semibold">Sales Pipeline</div>
          <div className="px-3 py-1 bg-green-500/20 text-green-500 rounded-full text-xs font-medium">Active</div>
        </div>
        <div className="flex-1 flex gap-4">
          <div className="flex-1 flex flex-col gap-3">
            <div className="text-xs font-medium text-muted-foreground uppercase">New (12)</div>
            <div className="bg-muted/30 rounded-lg border border-border/50 p-3 flex flex-col gap-2 shadow-sm">
              <div className="text-sm font-semibold text-foreground">Riya Sharma</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> TechFlow Inc.</div>
            </div>
            <div className="bg-muted/30 rounded-lg border border-border/50 p-3 flex flex-col gap-2 shadow-sm">
              <div className="text-sm font-semibold text-foreground">Amit Verma</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Global Logistics</div>
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-3">
            <div className="text-xs font-medium text-muted-foreground uppercase">Contacted (5)</div>
            <div className="bg-muted/30 rounded-lg border border-border/50 p-3 flex flex-col gap-2 shadow-sm">
              <div className="text-sm font-semibold text-foreground">Karan Mehta</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-yellow-500"></div> Zenith Corp</div>
            </div>
          </div>
          <div className="flex-1 flex flex-col gap-3">
            <div className="text-xs font-medium text-muted-foreground uppercase">Qualified (2)</div>
            <div className="bg-muted/30 rounded-lg border border-border/50 p-3 flex flex-col gap-2 shadow-sm border-brand-500/30 bg-brand-500/5">
              <div className="text-sm font-semibold text-foreground">Neha Gupta</div>
              <div className="text-xs text-muted-foreground flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"></div> Nexus Retail</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "hrms",
    title: "HRMS & Operations",
    description:
      "Manage your entire workforce seamlessly. Track attendance, process payroll, manage leave requests, and monitor employee performance all within the same unified platform.",
    icon: Users,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    visual: (
      <div className="w-full h-full flex flex-col gap-4 bg-card border border-border/50 rounded-xl p-6 shadow-xl">
        <div className="flex justify-between items-center pb-4 border-b border-border/50">
          <div className="text-lg font-semibold">Team Directory</div>
          <div className="px-3 py-1 bg-brand-500/20 text-brand-500 rounded-full text-xs font-medium">+ Add Member</div>
        </div>
        <div className="flex-1 flex flex-col gap-3">
          {[
            { name: "Vikram Singh", role: "Senior Developer", status: "bg-green-500" },
            { name: "Priya Patel", role: "Product Manager", status: "bg-green-500" },
            { name: "Rahul Deshmukh", role: "UX Designer", status: "bg-yellow-500" },
            { name: "Anjali Rao", role: "Marketing Lead", status: "bg-gray-500" }
          ].map((user, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border/50 hover:bg-muted/10 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-foreground font-bold text-sm">
                  {user.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.role}</div>
                </div>
              </div>
              <div className={`w-3 h-3 rounded-full ${user.status}`} title="Status" />
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "invoicing",
    title: "Invoicing & Billing",
    description:
      "Create professional invoices in seconds, track payments, and set up automated recurring billing. Keep your cash flow healthy with built-in payment reminders and seamless ledger integration.",
    icon: Receipt,
    color: "text-green-500",
    bg: "bg-green-500/10",
    visual: (
      <div className="w-full h-full flex flex-col gap-4 bg-card border border-border/50 rounded-xl p-6 shadow-xl">
         <div className="flex justify-between items-center pb-4 border-b border-border/50">
          <div className="text-lg font-semibold">Invoice #INV-2026</div>
          <div className="text-xl font-bold text-foreground">$4,500.00</div>
        </div>
        <div className="flex-1 flex flex-col gap-4">
          <div className="flex justify-between text-sm text-muted-foreground border-b border-border/50 pb-2">
            <span>Description</span>
            <span>Amount</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="font-medium text-foreground">OrbitCRM Enterprise License (Q3)</div>
            <div className="text-muted-foreground">$3,000.00</div>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="font-medium text-foreground">Custom Onboarding & Setup</div>
            <div className="text-muted-foreground">$1,000.00</div>
          </div>
          <div className="flex justify-between items-center text-sm">
            <div className="font-medium text-foreground">Premium 24/7 Support Add-on</div>
            <div className="text-muted-foreground">$500.00</div>
          </div>
          <div className="mt-auto pt-4 border-t border-border/50 flex justify-between items-center font-bold">
            <span className="text-foreground">Total Due</span>
            <span className="text-brand-500 text-xl">$4,500.00</span>
          </div>
          <button className="w-full py-3 bg-foreground text-background rounded-lg font-semibold mt-2 hover:bg-foreground/90 transition-colors">
            Send Invoice via Email
          </button>
        </div>
      </div>
    ),
  },
];

export function Features() {
  const [activeFeature, setActiveFeature] = useState(0);

  // Using Intersection Observer to detect which feature is currently in view
  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    
    features.forEach((_, index) => {
      const element = document.getElementById(`feature-${index}`);
      if (element) {
        const observer = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting) {
              setActiveFeature(index);
            }
          },
          { rootMargin: "-40% 0px -40% 0px" } // Triggers when element is near center
        );
        observer.observe(element);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <section id="features" className="py-24 md:py-32 bg-background relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <h2 className="font-outfit text-3xl md:text-5xl font-bold mb-6">
            Everything you need. <br />
            <span className="text-muted-foreground">Nothing you don't.</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            A fully integrated suite of tools designed to replace your fragmented stack and unify your entire operations.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 relative items-start">
          {/* Left Column - Scrolling Text */}
          <div className="w-full lg:w-1/2 flex flex-col gap-24 lg:gap-64 py-10 lg:py-32">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.id}
                  id={`feature-${index}`}
                  className={cn(
                    "transition-all duration-500",
                    activeFeature === index ? "opacity-100" : "opacity-30 lg:opacity-30"
                  )}
                >
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6", feature.bg, feature.color)}>
                    <Icon size={28} />
                  </div>
                  <h3 className="font-outfit text-3xl font-bold mb-4">{feature.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column - Sticky Visual */}
          <div className="hidden lg:block w-1/2 sticky top-32 h-[600px] overflow-hidden rounded-2xl">
            {features.map((feature, index) => (
              <motion.div
                key={`visual-${feature.id}`}
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: activeFeature === index ? 1 : 0,
                  y: activeFeature === index ? 0 : 20,
                  pointerEvents: activeFeature === index ? "auto" : "none",
                }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {feature.visual}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
