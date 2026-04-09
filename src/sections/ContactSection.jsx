import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

const socialLinks = [
  { icon: <Twitter size={22} />, url: "https://twitter.com" },
  { icon: <Linkedin size={22} />, url: "https://linkedin.com" },
  { icon: <Instagram size={22} />, url: "https://instagram.com" },
];

const ContactSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for reaching out! We’ll respond shortly.");
    setForm({ name: "", email: "", company: "", message: "" });
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-24 bg-transparent"
    >
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Have Questions? Let’s Chat
        </motion.h2>

        <motion.p
          className="text-slate-600 text-lg md:text-xl mb-14 text-center max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Whether it’s a question, idea, or feedback — we’re all ears.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-14 items-start">
          <motion.form
            onSubmit={handleSubmit}
            className="w-full"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-300 bg-white/80 backdrop-blur-md p-4 text-slate-900 placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-slate-300 bg-white/80 backdrop-blur-md p-4 text-slate-900 placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            <input
              type="text"
              name="company"
              placeholder="Company (optional)"
              value={form.company}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-300 bg-white/80 backdrop-blur-md p-4 mb-4 text-slate-900 placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              required
              rows={6}
              className="w-full rounded-xl border border-slate-300 bg-white/80 backdrop-blur-md p-4 mb-5 text-slate-900 placeholder:text-slate-500 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
            />

            <motion.button
              type="submit"
              className="w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:opacity-90 transition"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Reach Out
            </motion.button>
          </motion.form>

          <motion.div
            className="flex flex-col justify-center gap-6 pt-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <motion.div
              className="flex items-center gap-4 text-slate-800 text-xl"
              whileHover={{ x: 6 }}
            >
              <MapPin className="text-pink-500" size={26} />
              <span>123 Your Street, Ahmedabad, India</span>
            </motion.div>

            <motion.div
              className="flex items-center gap-4 text-slate-800 text-xl"
              whileHover={{ x: 6 }}
            >
              <Phone className="text-pink-500" size={26} />
              <span>+91 12345 67890</span>
            </motion.div>

            <motion.div
              className="flex items-center gap-4 text-slate-800 text-xl"
              whileHover={{ x: 6 }}
            >
              <Mail className="text-pink-500" size={26} />
              <span>contact@yourcompany.com</span>
            </motion.div>

            <div className="flex gap-4 pt-4">
              {socialLinks.map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full border border-slate-300 bg-white/80 text-slate-700 backdrop-blur-md shadow-sm transition hover:bg-pink-50"
                  whileHover={{ scale: 1.12 }}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
