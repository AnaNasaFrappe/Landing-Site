import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn, fadeIn } from "../utils/motion";
import SectionHeading from "./ui/SectionHeading";
import GameButton from "./ui/GameButton";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (response.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        throw new Error(data.error || "Failed");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl glass-panel text-white placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary border border-primary/20 transition-all focus:border-accent/40";

  return (
    <div className="xl:mt-8 flex xl:flex-row flex-col-reverse gap-12">
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75]"
      >
        <SectionHeading sub="Send a Message" title="Contact Us" />

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-5"
        >
          {[
            { name: "name", label: "Your Name", type: "text", placeholder: "What's your hero name?" },
            { name: "email", label: "Your Email", type: "email", placeholder: "Where can we reach you?" },
          ].map((field) => (
            <label key={field.name} className="flex flex-col gap-2">
              <span className="text-sky font-medium text-sm">{field.label}</span>
              <input
                type={field.type}
                name={field.name}
                value={form[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                className={inputClass}
                required
              />
            </label>
          ))}

          <label className="flex flex-col gap-2">
            <span className="text-sky font-medium text-sm">Your Message</span>
            <textarea
              rows={5}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us about your quest..."
              className={`${inputClass} resize-none`}
              required
            />
          </label>

          <GameButton type="submit" disabled={loading} className="self-start mt-2">
            {loading ? "Sending..." : "Send Message 🚀"}
          </GameButton>

          {status === "success" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-success font-medium"
            >
              ✅ Message received! We'll get back to you soon.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 font-medium"
            >
              ❌ Something went wrong. Please try again.
            </motion.p>
          )}
        </form>
      </motion.div>

      <motion.div
        variants={fadeIn("left", "tween", 0.3, 1)}
        className="xl:flex-1 xl:h-auto md:h-[500px] h-[350px] relative"
      >
        <div className="absolute inset-0 rounded-2xl border border-primary/20 overflow-hidden">
          <EarthCanvas />
        </div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
