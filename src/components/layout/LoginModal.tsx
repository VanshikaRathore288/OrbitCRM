"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Lock, ArrowRight, Sparkles } from "lucide-react";

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      // Reset state when modal closes
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
        setPassword("");
      }, 300);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[101] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              className="pointer-events-auto w-full max-w-md bg-card border border-border/60 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header stripe */}
              <div className="relative h-2 bg-gradient-to-r from-brand-500 via-indigo-500 to-brand-400" />

              <div className="px-8 pt-8 pb-10">
                {/* Close button */}
                <button
                  onClick={onClose}
                  id="login-modal-close"
                  className="absolute top-6 right-6 w-8 h-8 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all"
                  aria-label="Close modal"
                >
                  <X size={16} />
                </button>

                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      {/* Logo & Title */}
                      <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-brand-500 flex items-center justify-center text-white font-bold text-xl shrink-0">
                          O
                        </div>
                        <div>
                          <div className="font-outfit font-bold text-xl text-foreground">
                            OrbitCRM
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Welcome back
                          </div>
                        </div>
                      </div>

                      <h2 className="font-outfit text-2xl font-bold text-foreground mb-1">
                        Sign in to your account
                      </h2>
                      <p className="text-sm text-muted-foreground mb-8">
                        Access your dashboard, pipeline, and team tools.
                      </p>

                      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        {/* Email Field */}
                        <div className="flex flex-col gap-2">
                          <label
                            htmlFor="login-email"
                            className="text-sm font-medium text-foreground"
                          >
                            Work email
                          </label>
                          <div className="relative">
                            <Mail
                              size={16}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                            />
                            <input
                              id="login-email"
                              type="email"
                              autoComplete="email"
                              placeholder="you@company.com"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full pl-10 pr-4 py-3 bg-muted/40 border border-border/60 rounded-xl text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all"
                            />
                          </div>
                        </div>

                        {/* Password Field */}
                        <div className="flex flex-col gap-2">
                          <div className="flex justify-between items-center">
                            <label
                              htmlFor="login-password"
                              className="text-sm font-medium text-foreground"
                            >
                              Password
                            </label>
                            <button
                              type="button"
                              className="text-xs text-brand-500 hover:text-brand-400 transition-colors"
                            >
                              Forgot password?
                            </button>
                          </div>
                          <div className="relative">
                            <Lock
                              size={16}
                              className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                            />
                            <input
                              id="login-password"
                              type="password"
                              autoComplete="current-password"
                              placeholder="••••••••"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              className="w-full pl-10 pr-4 py-3 bg-muted/40 border border-border/60 rounded-xl text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all"
                            />
                          </div>
                        </div>

                        {/* Submit */}
                        <button
                          id="login-submit"
                          type="submit"
                          className="w-full py-3.5 mt-1 rounded-xl bg-brand-600 text-white font-semibold text-sm flex items-center justify-center gap-2 hover:bg-brand-500 active:scale-95 transition-all group shadow-lg shadow-brand-500/20"
                        >
                          Log In
                          <ArrowRight
                            size={16}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </button>
                      </form>

                      <p className="text-center text-xs text-muted-foreground mt-6">
                        Don&apos;t have an account?{" "}
                        <button
                          type="button"
                          className="text-brand-500 hover:text-brand-400 font-medium transition-colors"
                          onClick={() => setSubmitted(true)}
                        >
                          Request access →
                        </button>
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center text-center py-8"
                    >
                      <div className="w-16 h-16 rounded-full bg-brand-500/15 border border-brand-500/30 flex items-center justify-center mb-6">
                        <Sparkles size={28} className="text-brand-500" />
                      </div>
                      <h3 className="font-outfit text-2xl font-bold text-foreground mb-3">
                        This is a demo
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-8">
                        OrbitCRM is currently in private beta. Please{" "}
                        <span className="text-brand-500 font-medium">
                          request access
                        </span>{" "}
                        below and our team will be in touch within 24 hours.
                      </p>
                      <button
                        id="login-request-access"
                        onClick={onClose}
                        className="px-8 py-3 rounded-full bg-brand-600 text-white font-semibold text-sm hover:bg-brand-500 active:scale-95 transition-all shadow-lg shadow-brand-500/20"
                      >
                        Request Access →
                      </button>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="mt-4 text-xs text-muted-foreground hover:text-foreground transition-colors"
                      >
                        ← Back to login
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
