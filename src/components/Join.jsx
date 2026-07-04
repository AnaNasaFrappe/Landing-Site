import { useState } from "react";
import { motion } from "framer-motion";
import { EarthCanvas } from "./canvas";

const Join = () => {
  const [email, setEmail] = useState("");
  const [newsStatus, setNewsStatus] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [contactStatus, setContactStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!email) return;
    setNewsStatus("sending");
    try {
      const res = await fetch("http://localhost:5000/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setNewsStatus("success");
        setEmail("");
      } else throw new Error();
    } catch {
      setNewsStatus("error");
    }
  };

  const handleContact = async (e) => {
    e.preventDefault();
    setLoading(true);
    setContactStatus("");
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setContactStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else throw new Error();
    } catch {
      setContactStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="join" className="relative z-10 py-32 lg:py-48 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[90rem] mx-auto">
        {/* Newsletter block */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center border-b border-white/5 pb-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="label-caps text-primary-light mb-6">Stay in the loop</p>
            <h2 className="display-md text-sky">
              Join the <em className="text-accent not-italic">adventure.</em>
            </h2>
            <p className="body-lg mt-6 max-w-md">
              Early access, devlog drops, and exclusive sneak peeks — delivered
              to your inbox.
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleNewsletter}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="input-field"
              required
            />
            <button type="submit" className="btn-fill self-start" disabled={newsStatus === "sending"}>
              {newsStatus === "sending" ? "Sending..." : "Subscribe"}
            </button>
            {newsStatus === "success" && (
              <p className="text-success text-sm">Welcome to the party.</p>
            )}
            {newsStatus === "error" && (
              <p className="text-red-400 text-sm">Something went wrong. Try again.</p>
            )}
          </motion.form>
        </div>

        {/* Contact block */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 pt-32 items-start">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="label-caps text-primary-light mb-6">Get in touch</p>
            <h2 className="display-md text-sky">
              Start a <em className="text-accent not-italic">conversation.</em>
            </h2>
            <p className="body-lg mt-6 max-w-md">
              Partnerships, press, or just saying hello — we'd love to hear from you.
            </p>

            <form onSubmit={handleContact} className="mt-12 flex flex-col gap-8">
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="input-field"
                required
              />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your email"
                className="input-field"
                required
              />
              <textarea
                name="message"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your message"
                rows={4}
                className="input-field resize-none"
                required
              />
              <button type="submit" className="btn-outline self-start" disabled={loading}>
                {loading ? "Sending..." : "Send Message"}
              </button>
              {contactStatus === "success" && (
                <p className="text-success text-sm">Message received. Talk soon.</p>
              )}
              {contactStatus === "error" && (
                <p className="text-red-400 text-sm">Failed to send. Please retry.</p>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[400px] lg:h-[500px] relative border border-white/5 overflow-hidden"
          >
            <EarthCanvas />
            <div className="absolute inset-0 bg-gradient-to-t from-surface/60 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Join;
