"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, CreditCard, ShieldCheck, Sparkles, X, Zap } from "lucide-react";

export function PricingModal({
  open,
  onClose,
  downloadUrl,
  version,
}: {
  open: boolean;
  onClose: () => void;
  downloadUrl: string;
  version: string;
}) {
  const [step, setStep] = useState<"plans" | "checkout" | "success">("plans");
  const [method, setMethod] = useState<"card" | "upi" | "paypal">("card");
  const [email, setEmail] = useState("");

  const handleClose = () => {
    setStep("plans");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/60 p-4 backdrop-blur-xs"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ type: "spring", stiffness: 450, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[720px] rounded-[24px] border-[3px] border-[#141414] bg-[#f6f2e9] p-6 shadow-[8px_8px_0_#141414] sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close pricing modal"
              className="absolute right-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 border-[#141414] bg-[#fffdf8] text-[#141414] shadow-[2px_2px_0_#141414] transition hover:bg-[#ffb800]"
            >
              <X className="h-4 w-4" />
            </button>

            {step === "plans" && (
              <>
                <div className="mb-6 text-center">
                  <span className="mb-2 inline-flex -rotate-1 items-center gap-1.5 rounded-full border-2 border-[#141414] bg-[#a7f3d0] px-3 py-1 text-[11px] font-black uppercase tracking-wider text-[#141414] shadow-[2px_2px_0_#141414]">
                    <Sparkles className="h-3.5 w-3.5" />
                    100% Free Launch Edition
                  </span>
                  <h3 className="text-[28px] font-extrabold tracking-tight text-[#141414]">
                    Choose Your Island Pass
                  </h3>
                  <p className="mt-1 text-[14px] text-[#4a4a4a]">
                    Payment gateway ready for future Pro add-ons — completely <strong>$0 Free</strong> right now.
                  </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Free Core Plan */}
                  <div className="flex flex-col justify-between rounded-[20px] border-2 border-[#141414] bg-[#fffdf8] p-5 shadow-[5px_5px_0_#141414]">
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-[16px] font-extrabold text-[#141414]">Core Edition</span>
                        <span className="rounded-full border-2 border-[#141414] bg-[#f6f2e9] px-2.5 py-0.5 text-[11px] font-bold">
                          v{version}
                        </span>
                      </div>
                      <div className="mb-4 flex items-baseline gap-1">
                        <span className="text-[34px] font-black text-[#141414]">$0</span>
                        <span className="text-[13px] font-semibold text-[#555]">/ forever</span>
                      </div>
                      <ul className="mb-6 space-y-2 text-[13px] font-medium text-[#2b2b2b]">
                        {[
                          "Transparent Screen Canvas",
                          "Gemini Live Voice (BYOK)",
                          "Local DPAPI Key Encryption",
                          "Automatic SHA-256 Updates",
                        ].map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <Check className="h-4 w-4 shrink-0 text-[#10b981]" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href={downloadUrl}
                      className="inline-flex h-[44px] w-full items-center justify-center rounded-full border-2 border-[#141414] bg-[#fffdf8] text-[13.5px] font-bold text-[#141414] shadow-[3px_3px_0_#141414] transition hover:bg-[#ffb800]"
                    >
                      Download Free ($0)
                    </a>
                  </div>

                  {/* Pro Pass (Free Promo) */}
                  <div className="relative flex flex-col justify-between rounded-[20px] border-2 border-[#141414] bg-[#fffdf8] p-5 shadow-[5px_5px_0_#141414]">
                    <span className="absolute -top-3 right-4 rotate-2 rounded-full border-2 border-[#141414] bg-[#ffb800] px-2.5 py-0.5 text-[10.5px] font-black uppercase text-[#141414] shadow-[2px_2px_0_#141414]">
                      Free Right Now
                    </span>
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <Zap className="h-4 w-4 text-[#d92b4b]" />
                        <span className="text-[16px] font-extrabold text-[#141414]">Pro Supporter</span>
                      </div>
                      <div className="mb-4 flex items-baseline gap-2">
                        <span className="text-[34px] font-black text-[#d92b4b]">$0</span>
                        <span className="text-[15px] font-bold text-[#777] line-through">$9/mo</span>
                      </div>
                      <ul className="mb-6 space-y-2 text-[13px] font-medium text-[#2b2b2b]">
                        {[
                          "Everything in Core Edition",
                          "Antigravity Cloud Sandbox",
                          "Custom Zine & Glass Themes",
                          "Priority Feature Requests",
                        ].map((f) => (
                          <li key={f} className="flex items-center gap-2">
                            <Check className="h-4 w-4 shrink-0 text-[#d92b4b]" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStep("checkout")}
                      className="inline-flex h-[44px] w-full cursor-pointer items-center justify-center rounded-full border-2 border-[#141414] bg-[#d92b4b] text-[13.5px] font-bold text-white shadow-[3px_3px_0_#141414] transition hover:brightness-110"
                    >
                      Claim Free Pro Pass →
                    </button>
                  </div>
                </div>
              </>
            )}

            {step === "checkout" && (
              <div>
                <button
                  type="button"
                  onClick={() => setStep("plans")}
                  className="mb-4 cursor-pointer text-[12.5px] font-bold text-[#4a4a4a] underline hover:text-[#141414]"
                >
                  ← Back to plans
                </button>
                <h3 className="mb-1 text-[22px] font-extrabold text-[#141414]">
                  Checkout — Pro Supporter Pass
                </h3>
                <p className="mb-5 text-[13px] text-[#4a4a4a]">
                  Promo code <code className="rounded border border-[#141414] bg-[#ffb800] px-1.5 py-0.5 font-bold text-[#141414]">FREE100</code> applied. Total due today: <strong>$0.00</strong>
                </p>

                <div className="mb-4 flex gap-2">
                  {(["card", "upi", "paypal"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethod(m)}
                      className={`flex-1 cursor-pointer rounded-xl border-2 border-[#141414] py-2 text-[12.5px] font-bold uppercase shadow-[2px_2px_0_#141414] ${
                        method === m ? "bg-[#ffb800] text-[#141414]" : "bg-[#fffdf8] text-[#4a4a4a]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <div className="mb-5 space-y-3 rounded-2xl border-2 border-[#141414] bg-[#fffdf8] p-4 shadow-[4px_4px_0_#141414]">
                  <div>
                    <label className="mb-1 block text-[12px] font-bold text-[#141414]">
                      Email for License Key
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border-2 border-[#141414] bg-[#f6f2e9] px-3 py-2 text-[13.5px] font-medium text-[#141414] outline-none focus:bg-white"
                    />
                  </div>
                  <div className="flex items-center justify-between border-t border-[#141414]/15 pt-3 text-[13px] font-bold text-[#141414]">
                    <span className="flex items-center gap-1.5">
                      <CreditCard className="h-4 w-4" />
                      Total Due Today
                    </span>
                    <span className="text-[16px] font-black text-[#10b981]">$0.00 (Free)</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep("success")}
                  className="inline-flex h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#141414] bg-[#d92b4b] text-[14px] font-bold text-white shadow-[4px_4px_0_#141414] transition hover:brightness-110"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>Complete Free Checkout ($0.00)</span>
                </button>
              </div>
            )}

            {step === "success" && (
              <div className="py-6 text-center">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#141414] bg-[#a7f3d0] shadow-[4px_4px_0_#141414]">
                  <Check className="h-7 w-7 text-[#141414]" />
                </div>
                <h3 className="mb-2 text-[24px] font-extrabold text-[#141414]">
                  You&apos;re All Set! 🎉
                </h3>
                <p className="mx-auto mb-6 max-w-[420px] text-[14px] text-[#4a4a4a]">
                  Your Free Pro Supporter pass is active{email ? ` for ${email}` : ""}. Download Island v{version} below and enjoy!
                </p>
                <a
                  href={downloadUrl}
                  className="inline-flex h-[46px] items-center justify-center rounded-full border-2 border-[#141414] bg-[#d92b4b] px-7 text-[14px] font-bold text-white shadow-[4px_4px_0_#141414] transition hover:brightness-110"
                >
                  Download Island v{version}
                </a>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
