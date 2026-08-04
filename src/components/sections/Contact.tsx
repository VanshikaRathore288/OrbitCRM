"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function Contact() {
  const [formState, setFormState] = useState({
    status: "idle", // idle, submitting, success, error
    message: ""
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState({ status: "submitting", message: "" });
    
    // Simulate API call
    setTimeout(() => {
      setFormState({ 
        status: "success", 
        message: "Thanks for reaching out! Our team will contact you shortly to schedule your demo."
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-muted/20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-outfit text-4xl md:text-5xl font-bold mb-6">
                Ready to transform your operations?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Book a personalized demo with our product experts and see how OrbitCRM can streamline your entire workflow.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Personalized walkthrough of Lead, HR, and Invoice management",
                  "Discussion on your specific business requirements",
                  "Pricing plans tailored to your team size and needs",
                  "No commitment required"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <div className="w-6 h-6 rounded-full bg-brand-500/10 text-brand-500 flex items-center justify-center shrink-0">
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1 5L4.5 8.5L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border/50 rounded-2xl p-8 md:p-10 shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-6">Get your free demo</h3>
            
            {formState.status === "success" ? (
              <div className="bg-green-500/10 border border-green-500/20 text-green-500 rounded-lg p-4 mb-6">
                {formState.message}
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="firstName" className="text-sm font-medium">First Name</label>
                    <input 
                      type="text" 
                      id="firstName" 
                      required 
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border/50 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
                      placeholder="John"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="lastName" className="text-sm font-medium">Last Name</label>
                    <input 
                      type="text" 
                      id="lastName" 
                      required 
                      className="w-full px-4 py-3 rounded-lg bg-background border border-border/50 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Work Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border/50 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
                    placeholder="john@company.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-medium">Company Name</label>
                  <input 
                    type="text" 
                    id="company" 
                    required 
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border/50 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all"
                    placeholder="Acme Inc."
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">How can we help?</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-border/50 focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition-all resize-none"
                    placeholder="Tell us a bit about your current challenges..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formState.status === "submitting"}
                  className="w-full py-4 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-500 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {formState.status === "submitting" ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Request Demo"
                  )}
                </button>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  By submitting this form, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
