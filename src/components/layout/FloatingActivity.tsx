"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

const activities = [
  {
    icon: "🎯",
    text: "New lead captured from IndiaMART",
    sub: "TechFlow Inc. • just now",
    color: "bg-blue-500/20 text-blue-400",
  },
  {
    icon: "✅",
    text: "Karan Mehta closed a ₹2.4L deal",
    sub: "Zenith Corp • 1 min ago",
    color: "bg-green-500/20 text-green-400",
  },
  {
    icon: "📄",
    text: "Invoice #INV-2026 paid",
    sub: "Nexus Retail • 2 min ago",
    color: "bg-purple-500/20 text-purple-400",
  },
  {
    icon: "👤",
    text: "Riya Sharma moved to Qualified",
    sub: "Sales Pipeline • 3 min ago",
    color: "bg-brand-500/20 text-brand-400",
  },
  {
    icon: "🔗",
    text: "New lead from Facebook Lead Ads",
    sub: "Campaign: Summer Sale • 4 min ago",
    color: "bg-orange-500/20 text-orange-400",
  },
  {
    icon: "🏢",
    text: "Anjali Rao joined the team",
    sub: "Marketing Lead • HRMS • 5 min ago",
    color: "bg-pink-500/20 text-pink-400",
  },
];

export function FloatingActivity() {
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);
  const toastRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    // Delay first appearance
    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 3000);
    return () => clearTimeout(initialTimer);
  }, []);

  useEffect(() => {
    if (!visible || !toastRef.current) return;

    // Animate in
    gsap.fromTo(
      toastRef.current,
      { opacity: 0, y: 20, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.4)" }
    );

    // After 3.5s: animate out, then switch
    const outTimer = setTimeout(() => {
      if (!toastRef.current) return;
      gsap.to(toastRef.current, {
        opacity: 0,
        y: -12,
        scale: 0.95,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          setCurrent((prev) => (prev + 1) % activities.length);
        },
      });
    }, 3500);

    return () => clearTimeout(outTimer);
  }, [visible, current]);

  if (!visible) return null;

  const activity = activities[current];

  return (
    <div className="fixed bottom-6 left-6 z-40 pointer-events-none select-none">
      <div
        ref={toastRef}
        className="bg-card/90 backdrop-blur-md border border-border/60 rounded-2xl p-4 shadow-2xl shadow-black/40 flex items-start gap-3 max-w-[280px] pointer-events-auto"
      >
        {/* Icon badge */}
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0 ${activity.color}`}
        >
          {activity.icon}
        </div>

        {/* Text */}
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold text-foreground leading-snug">
            {activity.text}
          </p>
          <p className="text-[10px] text-muted-foreground mt-0.5 truncate">
            {activity.sub}
          </p>
        </div>

        {/* Live dot */}
        <div className="shrink-0 pt-0.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
        </div>
      </div>
    </div>
  );
}
