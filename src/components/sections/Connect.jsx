import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EarthCanvas } from "../canvas";
import { subscribeNewsletter, sendContact } from "../../api/client";

const Field = ({ label, id, children }) => (
  <div className="field-group">
    <label htmlFor={id} className="field-label">
      {label}
    </label>
    {children}
  </div>
);

const Connect = () => {
  const [email, setEmail] = useState("");
  const [newsState, setNewsState] = useState("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [contactState, setContactState] = useState("idle");

  const onNewsletter = async (e) => {
    e.preventDefault();
    setNewsState("loading");
    try {
      await subscribeNewsletter(email);
      setNewsState("done");
      setEmail("");
    } catch {
      setNewsState("error");
    }
  };

  const onContact = async (e) => {
    e.preventDefault();
    setContactState("loading");
    try {
      await sendContact(form);
      setContactState("done");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setContactState("error");
    }
  };

  return (
    <section id="connect" className="section-space page-shell">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-head"
      >
        <p className="t-label text-teal-bright mb-4">Connect</p>
        <h2 className="t-display text-3xl sm:text-5xl lg:text-6xl text-white">Stay Close</h2>
        <p className="text-fog mt-4 max-w-lg text-base sm:text-lg">
          Join the newsletter for early access, or reach out directly — we read every message.
        </p>
      </motion.div>

      <div className="connect-layout">
        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="connect-card connect-card--newsletter"
        >
          <div className="connect-card-accent connect-card-accent--gold" aria-hidden />
          <div className="connect-card-body">
            <header className="connect-card-head">
              <span className="pill text-gold border-gold/30">Newsletter</span>
              <h3 className="t-display text-2xl sm:text-3xl text-white">Early Access</h3>
              <p className="text-fog text-sm sm:text-base leading-relaxed">
                Be first to hear about betas, launches, and behind-the-scenes drops.
              </p>
            </header>

            <form onSubmit={onNewsletter} className="connect-form">
              <Field label="Email address" id="newsletter-email">
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="field"
                  autoComplete="email"
                  required
                />
              </Field>
              <button
                type="submit"
                data-cursor="hover"
                className="btn btn-gold w-full sm:w-auto"
                disabled={newsState === "loading"}
              >
                {newsState === "loading" ? "Subscribing…" : "Subscribe"}
              </button>
              <AnimatePresence mode="wait">
                {newsState === "done" && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="connect-feedback connect-feedback--success"
                  >
                    You're in — welcome aboard ✓
                  </motion.p>
                )}
                {newsState === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="connect-feedback connect-feedback--error"
                  >
                    Something went wrong. Please try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </motion.article>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="connect-card connect-card--contact"
        >
          <div className="connect-card-accent connect-card-accent--teal" aria-hidden />
          <div className="connect-card-body">
            <header className="connect-card-head">
              <span className="pill text-teal-bright border-teal/30">Contact</span>
              <h3 className="t-display text-2xl sm:text-3xl text-white">Say Hello</h3>
              <p className="text-fog text-sm sm:text-base leading-relaxed">
                Partnerships, press, feedback, or just a friendly ping — drop us a line.
              </p>
            </header>

            <form onSubmit={onContact} className="connect-form">
              <div className="connect-form-row">
                <Field label="Name" id="contact-name">
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="field"
                    autoComplete="name"
                    required
                  />
                </Field>
                <Field label="Email" id="contact-email">
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="field"
                    autoComplete="email"
                    required
                  />
                </Field>
              </div>
              <Field label="Message" id="contact-message">
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="What's on your mind?"
                  rows={4}
                  className="field resize-none min-h-[7.5rem] sm:min-h-[8.5rem]"
                  required
                />
              </Field>
              <div className="connect-form-actions">
                <button
                  type="submit"
                  data-cursor="hover"
                  className="btn btn-ghost w-full sm:w-auto"
                  disabled={contactState === "loading"}
                >
                  {contactState === "loading" ? "Sending…" : "Send Message"}
                </button>
                <AnimatePresence mode="wait">
                  {contactState === "done" && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="connect-feedback connect-feedback--success"
                    >
                      Message sent ✓
                    </motion.span>
                  )}
                  {contactState === "error" && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="connect-feedback connect-feedback--error"
                    >
                      Failed to send — try again
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </motion.article>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="connect-planet panel planet-stage overflow-hidden relative"
        >
          <EarthCanvas />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-panel/90 via-transparent to-panel/20 pointer-events-none" />
          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 pointer-events-none">
            <p className="t-label text-teal-bright mb-1">Ananasa World</p>
            <p className="text-fog text-xs sm:text-sm">Explore the orbit</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Connect;
