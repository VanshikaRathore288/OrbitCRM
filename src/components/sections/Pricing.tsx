"use client";

import { useState } from "react";
import { motion, LayoutGroup } from "framer-motion";
import { Check, Zap } from "lucide-react";

const plans = [
  {
    name: "Starter",
    desc: "Perfect for small teams getting started with CRM.",
    monthlyPrice: 999,
    annualPrice: 799,
    color: "border-border/50",
    badge: null,
    cta: "Start Free Trial",
    ctaStyle:
      "border border-border/60 text-foreground hover:border-brand-500/50 hover:bg-brand-500/5",
    features: [
      "Up to 5 users",
      "Lead Management (up to 500 leads/mo)",
      "Basic Pipeline (3 stages)",
      "Invoice creation (10/mo)",
      "Email support",
      "1 integration connector",
    ],
    missing: ["HRMS module", "Advanced analytics", "Priority support"],
  },
  {
    name: "Growth",
    desc: "For scaling teams that need the full CRM suite.",
    monthlyPrice: 2999,
    annualPrice: 2399,
    color: "border-brand-500/60",
    badge: "Most Popular",
    cta: "Start Free Trial",
    ctaStyle: "bg-brand-600 text-white hover:bg-brand-500 shadow-lg shadow-brand-500/25",
    features: [
      "Up to 25 users",
      "Unlimited leads",
      "Full Pipeline (custom stages)",
      "HRMS — attendance & leave",
      "Invoicing — unlimited",
      "5 integration connectors",
      "Advanced analytics dashboard",
      "Priority email & chat support",
    ],
    missing: ["Dedicated account manager"],
  },
  {
    name: "Enterprise",
    desc: "Tailored for large organisations with custom needs.",
    monthlyPrice: null,
    annualPrice: null,
    color: "border-border/50",
    badge: null,
    cta: "Contact Sales",
    ctaStyle:
      "border border-border/60 text-foreground hover:border-brand-500/50 hover:bg-brand-500/5",
    features: [
      "Unlimited users",
      "Everything in Growth",
      "Full HRMS suite + Payroll",
      "All 10+ connectors",
      "Custom workflows & automation",
      "White-labelling options",
      "Dedicated account manager",
      "99.9% SLA + on-call support",
      "SSO / SAML / Active Directory",
    ],
    missing: [],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export function Pricing() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <section id="pricing" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-brand-500/5 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <h2 className="font-outfit text-3xl md:text-5xl font-bold mb-4">
            Simple, transparent{" "}
            <span className="text-brand-500">pricing</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            No hidden fees. No surprise bills. Cancel anytime.
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex items-center justify-center gap-4 mb-14"
        >
          <span
            className={`text-sm font-medium transition-colors ${
              !isAnnual ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Monthly
          </span>
          <LayoutGroup>
            <button
              onClick={() => setIsAnnual((v) => !v)}
              id="pricing-toggle"
              className={`relative w-14 h-7 rounded-full border transition-colors duration-300 ${
                isAnnual
                  ? "bg-brand-600 border-brand-600"
                  : "bg-muted border-border/60"
              }`}
              aria-label="Toggle billing period"
            >
              <motion.span
                layout
                className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-sm"
                animate={{ left: isAnnual ? "calc(100% - 1.5rem)" : "0.25rem" }}
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            </button>
          </LayoutGroup>
          <span
            className={`text-sm font-medium transition-colors flex items-center gap-2 ${
              isAnnual ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Annual
            {isAnnual && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-2 py-0.5 rounded-full bg-green-500/15 text-green-500 text-xs font-semibold border border-green-500/20"
              >
                Save 20%
              </motion.span>
            )}
          </span>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid md:grid-cols-3 gap-6 items-stretch"
        >
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              className={`relative flex flex-col rounded-2xl border-2 ${plan.color} bg-card p-8 ${
                plan.badge ? "shadow-2xl shadow-brand-500/10 scale-[1.02]" : ""
              } transition-all duration-300 hover:border-brand-500/40 hover:shadow-lg hover:shadow-brand-500/5`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-600 text-white text-xs font-bold shadow-lg shadow-brand-500/30">
                    <Zap size={11} className="fill-white" />
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Plan name & desc */}
              <div className="mb-6">
                <h3 className="font-outfit text-xl font-bold text-foreground mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground">{plan.desc}</p>
              </div>

              {/* Price */}
              <div className="mb-8">
                {plan.monthlyPrice !== null ? (
                  <div className="flex items-end gap-1">
                    <span className="font-outfit text-4xl font-bold text-foreground">
                      ₹
                      <motion.span
                        key={isAnnual ? "annual" : "monthly"}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        className="inline-block"
                      >
                        {(isAnnual ? plan.annualPrice : plan.monthlyPrice)?.toLocaleString("en-IN")}
                      </motion.span>
                    </span>
                    <span className="text-muted-foreground text-sm mb-1.5">/user/mo</span>
                  </div>
                ) : (
                  <div className="font-outfit text-3xl font-bold text-foreground">
                    Custom pricing
                  </div>
                )}
                {plan.monthlyPrice !== null && isAnnual && (
                  <p className="text-xs text-muted-foreground mt-1">
                    Billed annually · Save ₹
                    {(((plan.monthlyPrice - plan.annualPrice!) * 12)).toLocaleString("en-IN")}/yr
                  </p>
                )}
              </div>

              {/* CTA */}
              <a
                href="#contact"
                className={`w-full py-3 rounded-xl text-sm font-semibold text-center transition-all hover:scale-[1.02] active:scale-95 mb-8 block ${plan.ctaStyle}`}
              >
                {plan.cta}
              </a>

              {/* Features */}
              <ul className="flex flex-col gap-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="w-5 h-5 rounded-full bg-brand-500/15 text-brand-500 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    {f}
                  </li>
                ))}
                {plan.missing.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground/40 line-through">
                    <div className="w-5 h-5 rounded-full bg-muted/40 flex items-center justify-center shrink-0 mt-0.5">
                      <div className="w-1.5 h-px bg-muted-foreground/30 rounded" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          All plans include a{" "}
          <span className="text-foreground font-medium">14-day free trial</span>. No credit card required.
          &nbsp;·&nbsp;
          <a href="#contact" className="text-brand-500 hover:underline">
            Need a custom plan? Talk to us →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
