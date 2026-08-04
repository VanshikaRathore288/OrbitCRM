"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "OrbitCRM completely eliminated our data silos. Our leads from IndiaMART and 99acres now flow directly into the pipeline — no manual entry, zero drop-offs. It's a game-changer.",
    name: "Rajesh Khanna",
    title: "VP of Sales, PropNest Realty",
    avatar: "RK",
    avatarColor: "from-blue-500 to-indigo-600",
    stars: 5,
  },
  {
    quote:
      "The HRMS module alone saved our HR team 12+ hours per week. Attendance, leave approvals, and payroll — all in one place. The UI is just stunning; our team actually loves using it.",
    name: "Ananya Iyer",
    title: "Head of HR, Claritex Technologies",
    avatar: "AI",
    avatarColor: "from-purple-500 to-pink-600",
    stars: 5,
  },
  {
    quote:
      "We switched from three separate tools to OrbitCRM in under a week. Invoice creation that used to take 30 minutes now takes 2. The ROI was visible in the very first month.",
    name: "Sameer Bhatia",
    title: "CFO, Meridian BuildWorks",
    avatar: "SB",
    avatarColor: "from-green-500 to-teal-600",
    stars: 5,
  },
  {
    quote:
      "Facebook Lead Ads integration was seamless. Our marketing team can now track lead quality end-to-end — from ad click to closed deal — without leaving the CRM.",
    name: "Priya Sharma",
    title: "Growth Manager, AdVance Digital",
    avatar: "PS",
    avatarColor: "from-orange-500 to-red-500",
    stars: 5,
  },
  {
    quote:
      "Customer support response has been phenomenal. We had a custom workflow requirement and their team delivered a solution within 48 hours. Truly enterprise-grade service.",
    name: "Nikhil Menon",
    title: "CTO, Synapse Ventures",
    avatar: "NM",
    avatarColor: "from-cyan-500 to-blue-600",
    stars: 5,
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="w-4 h-4 text-yellow-400"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // GSAP horizontal scroll marquee for the testimonial cards
  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      // Pause/resume on hover
      const cards = track.querySelectorAll(".testimonial-card");

      const tl = gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: 28,
        repeat: -1,
      });

      // Slow down on hover
      track.addEventListener("mouseenter", () => tl.timeScale(0.3));
      track.addEventListener("mouseleave", () => tl.timeScale(1));

      return () => {
        tl.kill();
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const duplicated = [...testimonials, ...testimonials];

  return (
    <section
      id="testimonials"
      ref={containerRef}
      className="py-24 md:py-32 bg-muted/20 overflow-hidden border-y border-border/50 relative"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-500/5 rounded-full blur-[100px] -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-6 mb-14 text-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 text-yellow-400 text-sm font-medium mb-6 border border-yellow-400/20">
          <span>★</span>
          <span>Loved by 10,000+ users</span>
        </div>
        <h2 className="font-outfit text-3xl md:text-5xl font-bold mb-4">
          Trusted by teams that <span className="text-brand-500">move fast</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Real results from real customers — across real estate, tech, manufacturing, and more.
        </p>
      </motion.div>

      {/* Marquee Track */}
      <div className="relative w-full flex overflow-hidden">
        {/* Left/Right fade */}
        <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <div ref={trackRef} className="flex gap-6 items-stretch" style={{ width: "max-content" }}>
          {duplicated.map((t, i) => (
            <div
              key={i}
              className="testimonial-card w-80 md:w-96 shrink-0 bg-card border border-border/50 rounded-2xl p-7 flex flex-col gap-4 hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/5 transition-all duration-300 cursor-default"
            >
              <StarRating count={t.stars} />
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-border/50">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.title}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-16 text-center"
      >
        <p className="text-muted-foreground text-sm mb-1">
          Join 10,000+ growing businesses on OrbitCRM
        </p>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 mt-4 px-8 py-3.5 rounded-full bg-brand-600 text-white font-semibold text-sm hover:bg-brand-500 active:scale-95 transition-all shadow-lg shadow-brand-500/20"
        >
          Start Your Free Trial →
        </a>
      </motion.div>
    </section>
  );
}
