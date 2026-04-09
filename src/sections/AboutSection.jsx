import { motion } from "framer-motion";

const AboutSection = () => {
  return (
    <section
      id="aboutus"
      className="relative bg-transparent scroll-mt-20 py-24"
    >
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-16 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src="/assets/AboutImg.png"
              alt="Storly platform"
              className="w-full rounded-2xl shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="mb-6 text-4xl font-extrabold text-slate-900">
              Empowering Creators to Build Their Own Digital Storefront
            </h2>

            <p className="mb-6 text-lg text-slate-600">
              Storly is a modern commerce platform built for creators,
              entrepreneurs, and small businesses who want to sell online
              without the complexity of traditional ecommerce platforms.
            </p>

            <p className="mb-8 text-lg text-slate-600">
              Our mission is to simplify online selling by giving creators
              a powerful storefront, product management tools, and analytics —
              all in one place.
            </p>

            <div className="space-y-3 text-slate-800">
              <div className="flex items-center gap-3">
                <span className="text-xl text-green-500">✓</span>
                <p>Creator-first platform</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xl text-green-500">✓</span>
                <p>Simple store management</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xl text-green-500">✓</span>
                <p>Built for modern digital commerce</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
