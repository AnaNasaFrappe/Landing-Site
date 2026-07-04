import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GameButton from "./ui/GameButton";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");

    try {
      const response = await fetch("http://localhost:5000/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        throw new Error("Failed");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="newsletter"
      className="relative py-24 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-r from-primary/15 via-surface to-success/10" />
      <div className="absolute inset-0 hero-grid opacity-30" />

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-block text-5xl mb-4"
        >
          ⚔️
        </motion.span>

        <motion.h2
          className="font-display font-black text-4xl md:text-5xl ananasa-text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Join the Adventure
        </motion.h2>

        <motion.p
          className="mt-4 text-muted text-lg max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
        >
          Get early access, devlog drops, and exclusive sneak peeks — straight
          to your inbox. Be the first to enter the Ananasa universe.
        </motion.p>

        {/* XP bar decoration */}
        <div className="mt-8 max-w-md mx-auto">
          <div className="flex justify-between text-xs text-muted mb-2 font-display uppercase tracking-wider">
            <span>Quest Progress</span>
            <span className="text-accent">Early Access</span>
          </div>
          <div className="h-2 rounded-full bg-surface-light overflow-hidden border border-primary/20">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-primary via-accent to-success"
              initial={{ width: "0%" }}
              whileInView={{ width: "72%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email, adventurer..."
            className="flex-1 px-5 py-3.5 rounded-full glass-panel text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent border border-primary/30"
            required
          />
          <GameButton type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Subscribe ⚡"}
          </GameButton>
        </motion.form>

        <AnimatePresence mode="wait">
          {status === "success" && (
            <motion.p
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 text-success font-semibold"
            >
              🎉 Quest accepted! Welcome to the party.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-5 text-red-400 font-semibold"
            >
              ❌ Quest failed. Try again, brave one.
            </motion.p>
          )}
        </AnimatePresence>

        <p className="mt-6 text-xs text-muted">
          No spam. Unsubscribe anytime. Your email stays in our vault.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;
