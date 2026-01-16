import React, { useState } from "react";
import { motion } from "framer-motion";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState(""); // 'sending', 'success', 'error'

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
        throw new Error("Failed to subscribe");
      }
    } catch (error) {
      console.error("Newsletter error:", error);
      setStatus("error");
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-[#007E7A]/10 to-[#5DBB63]/10">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-black"
          style={{ color: "#007E7A" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Stay in the Loop!
        </motion.h2>
        <motion.p
          className="mt-4 text-lg text-[#A0B3C6] max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          viewport={{ once: true }}
        >
          Get early access to new games, parenting tips, and playful learning resources — straight to your inbox.
        </motion.p>

        <motion.form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex-1">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="w-full px-5 py-3 rounded-full bg-white/90 text-[#0A192F] placeholder:text-[#A0B3C6] focus:outline-none focus:ring-2 focus:ring-[#FFC93C]"
              required
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="px-6 py-3 rounded-full font-bold transition-all"
            style={{
              backgroundColor: status === "sending" ? "#A0B3C6" : "#FFC93C",
              color: "#0A192F",
            }}
          >
            {status === "sending" ? "Sending..." : "Subscribe"}
          </button>
        </motion.form>

        {/* Feedback messages */}
        {status === "success" && (
          <motion.p
            className="mt-4 text-green-400 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ✅ Thank you! We will keep you updated.
          </motion.p>
        )}
        {status === "error" && (
          <motion.p
            className="mt-4 text-red-400 font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            ❌ Something went wrong. Please try again.
          </motion.p>
        )}

        <motion.p
          className="mt-6 text-sm text-[#A0B3C6]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          viewport={{ once: true }}
        >
          We respect your privacy. Unsubscribe anytime.
        </motion.p>
      </div>
    </section>
  );
};

export default Newsletter;