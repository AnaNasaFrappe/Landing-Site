import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Doodle from "../ui/Doodle";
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
      <SectionHeading
        title={
          <>
            Come build with us.
          </>
        }
        aside="Join the newsletter for early access, or reach out directly. We read every message."
      />

      <div className="connect-layout">
        <article
          className="connect-card connect-card--newsletter"
        >
          <div className="connect-card-accent connect-card-accent--gold" aria-hidden />
          <div className="connect-card-body">
            <header className="connect-card-head">
              <span className="pill pill-gold">Newsletter</span>
              <h3 className="t-display text-2xl sm:text-3xl text-ink">Early Access</h3>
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
                    role="status" className="connect-feedback connect-feedback--success"
                  >
                    You're in — welcome aboard ✓
                  </motion.p>
                )}
                {newsState === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    role="status" className="connect-feedback connect-feedback--error"
                  >
                    Something went wrong. Please try again.
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </div>
        </article>

        <article
          className="connect-card connect-card--contact"
        >
          <div className="connect-card-accent connect-card-accent--teal" aria-hidden />
          <div className="connect-card-body">
            <header className="connect-card-head">
              <span className="pill pill-straw">Contact</span>
              <h3 className="t-display text-2xl sm:text-3xl text-ink">Say Hello</h3>
              <p className="hand connect-note">
                a real human reads every one :)
                <Doodle name="underline" className="connect-note-line" strokeWidth={2.5} />
              </p>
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
                      role="status" className="connect-feedback connect-feedback--success"
                    >
                      Message sent ✓
                    </motion.span>
                  )}
                  {contactState === "error" && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      role="status" className="connect-feedback connect-feedback--error"
                    >
                      Failed to send — try again
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Connect;
