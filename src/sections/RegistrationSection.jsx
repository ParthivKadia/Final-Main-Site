import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const productCategories = [
  "Electronics",
  "Apparel",
  "Home & Living",
  "Health & Beauty",
  "Books",
  "eBooks",
  "Courses",
  "Templates",
  "Music",
  "Art",
  "Consulting",
  "Freelancing",
  "Coaching",
  "Event Management",
  "Other",
];

const businessTypes = ["Seller", "Business", "Creator"];
const PARTICLE_COUNT = 15;

const emptyForm = {
  name: "",
  email: "",
  username: "",
  password: "",
  confirmPassword: "",
  businessType: "",
  categories: [],
  website: "",
  bio: "",
};

const inputClassName =
  "w-full rounded-2xl border border-slate-300 bg-white/85 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-500 shadow-sm outline-none transition focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-400/20";

const businessGradients = {
  Seller: "from-indigo-500 via-violet-500 to-fuchsia-500",
  Business: "from-emerald-500 via-cyan-500 to-sky-500",
  Creator: "from-rose-500 via-pink-500 to-violet-500",
};

const RegistrationSection = () => {
  const [form, setForm] = useState(emptyForm);

  const handleChange = (e) => {
    const target = e.target;
    const { name, value } = target;

    if (name === "categories") {
      const checked = target.checked;

      setForm((prev) => ({
        ...prev,
        categories: checked
          ? [...prev.categories, value]
          : prev.categories.filter((cat) => cat !== value),
      }));

      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleBusinessTypeSelect = (type) => {
    setForm((prev) => ({ ...prev, businessType: type }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Store registration submitted!");
    setForm(emptyForm);
  };

  const particles = useMemo(
    () =>
      Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
        id: i,
        size: Math.random() * 6 + 2,
        x: Math.random() * 100,
        y: Math.random() * 100,
        duration: 2 + Math.random() * 3,
      })),
    []
  );

  const selectedGradient =
    businessGradients[form.businessType] ||
    "from-slate-600 via-slate-500 to-slate-700";

  return (
    <section
      id="registration"
      className="relative overflow-hidden bg-transparent px-6 py-18 scroll-mt-24"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-orange-400/15 blur-3xl" />
        <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-violet-400/15 blur-3xl" />

        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="absolute rounded-full bg-slate-400/20"
            style={{
              width: particle.size,
              height: particle.size,
              left: `${particle.x}%`,
              top: `${particle.y}%`,
            }}
            animate={{ y: [0, -18, 0], opacity: [0.12, 0.35, 0.12] }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl">
        <motion.h2
          className="mb-4 text-center text-4xl font-black tracking-tight text-slate-900 md:text-5xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Start Your Store Today
        </motion.h2>

        <motion.p
          className="mx-auto mb-12 max-w-3xl text-center text-lg text-slate-600 md:text-xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Join as a Seller, Business, or Creator and showcase your products across India.
        </motion.p>

        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[1.6fr_0.8fr]">
          <motion.form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-white/60 bg-white/55 p-6 shadow-[0_20px_60px_rgba(148,163,184,0.18)] backdrop-blur-xl md:p-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="grid gap-6">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Full Name / Business Name"
                  className={inputClassName}
                />
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="Email Address"
                  className={inputClassName}
                />
              </div>

              <input
                name="username"
                value={form.username}
                onChange={handleChange}
                placeholder="Store Username"
                className={inputClassName}
              />

              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                  className={inputClassName}
                />
                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm Password"
                  className={inputClassName}
                />
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Choose your profile
                </p>
                <div className="flex flex-wrap gap-3">
                  {businessTypes.map((type) => {
                    const active = form.businessType === type;

                    return (
                      <motion.button
                        key={type}
                        type="button"
                        onClick={() => handleBusinessTypeSelect(type)}
                        className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                          active
                            ? `bg-gradient-to-r ${businessGradients[type]} border-transparent text-white shadow-lg shadow-fuchsia-900/20`
                            : "border-slate-300 bg-white/75 text-slate-700 hover:border-fuchsia-400/40 hover:text-slate-900"
                        }`}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {type}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                  Select product categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {productCategories.map((cat) => {
                    const selected = form.categories.includes(cat);

                    return (
                      <label
                        key={cat}
                        className={`cursor-pointer rounded-full border px-3 py-2 text-sm font-medium transition ${
                          selected
                            ? "border-fuchsia-400 bg-fuchsia-500 text-white shadow-lg shadow-fuchsia-950/20"
                            : "border-slate-300 bg-white/75 text-slate-700 hover:border-fuchsia-400/40 hover:text-slate-900"
                        }`}
                      >
                        <input
                          type="checkbox"
                          value={cat}
                          name="categories"
                          checked={selected}
                          onChange={handleChange}
                          className="hidden"
                        />
                        {cat}
                      </label>
                    );
                  })}
                </div>
              </div>

              <input
                name="website"
                value={form.website}
                onChange={handleChange}
                placeholder="Website URL"
                className={inputClassName}
              />

              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                placeholder="Short bio about your store"
                rows={5}
                className={`${inputClassName} resize-none`}
              />

              <motion.button
                type="submit"
                className="w-full rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-6 py-4 text-base font-semibold text-white shadow-xl shadow-fuchsia-950/20"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                animate={{
                  boxShadow: [
                    "0 0 0 rgba(0,0,0,0)",
                    "0 0 28px rgba(217,70,239,0.20)",
                    "0 0 0 rgba(0,0,0,0)",
                  ],
                }}
                transition={{ duration: 2.4, repeat: Infinity }}
              >
                Create My Store
              </motion.button>
            </div>
          </motion.form>

          <motion.div
            className="rounded-[2rem] border border-white/60 bg-white/55 p-6 shadow-[0_20px_60px_rgba(148,163,184,0.18)] backdrop-blur-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h3 className="mb-5 text-center text-xl font-bold text-slate-900">
              Store Preview
            </h3>

            <div
              className={`rounded-[1.75rem] bg-gradient-to-r ${selectedGradient} p-5 text-white shadow-xl`}
            >
              <p className="text-center text-lg font-bold">
                {form.name || "Your Store Name"}
              </p>
              <p className="mt-1 text-center text-sm text-white/90">
                {form.businessType || "Business Type"}
              </p>
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-700/85 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-300">
                  Username
                </p>
                <p className="mt-2 text-sm font-medium text-white">
                  {form.username || "@yourstore"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-700/85 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-300">
                  Website
                </p>
                <p className="mt-2 break-words text-sm font-medium text-white">
                  {form.website || "www.yourstore.com"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-700/85 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-300">
                  Categories
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {(form.categories.length ? form.categories : ["Your categories"]).map(
                    (item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/15 px-3 py-1 text-xs font-semibold text-white"
                      >
                        {item}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-700/85 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-slate-300">
                  Bio
                </p>
                <p className="mt-2 text-sm leading-6 text-white/90">
                  {form.bio ||
                    "A quick introduction to your store will appear here so visitors can understand your brand at a glance."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default RegistrationSection;
