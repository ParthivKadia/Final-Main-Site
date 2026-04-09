import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";

const HeroSection = () => {
  return (
    <section
      id="home"
className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent pt-40 pb-20 scroll-mt-24"
    >
      {/* <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,_#fff8f3_0%,_#fdf7ff_45%,_#f7fbff_100%)]" />
        <div className="absolute left-1/2 top-[-8%] h-[540px] w-[540px] -translate-x-1/2 rounded-full bg-orange-200/55 blur-3xl" />
        <div className="absolute left-[12%] top-[18%] h-[320px] w-[320px] rounded-full bg-pink-200/35 blur-3xl" />
        <div className="absolute right-[10%] top-[18%] h-[300px] w-[300px] rounded-full bg-violet-200/30 blur-3xl" />
        <div className="absolute bottom-[-10%] left-[8%] h-[430px] w-[430px] rounded-full bg-sky-200/45 blur-3xl" />
        <div className="absolute bottom-[-12%] right-[12%] h-[430px] w-[430px] rounded-full bg-blue-200/40 blur-3xl" />
      </div> */}

      <div className="relative max-w-6xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-extrabold text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] tracking-tight max-w-5xl mx-auto text-slate-900"
        >
          One Store Link for{" "}
          <span className="text-slate-900">
            Everything You Sell
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 text-slate-600 text-base md:text-lg max-w-xl mx-auto leading-relaxed"
        >
          Storly lets creators and businesses launch a beautiful mini-store,
          sell products, and manage customers — without building a full
          ecommerce website.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex items-center justify-center gap-5 flex-wrap"
        >
          <a
            href="#registration"
            className="inline-flex items-center gap-2 px-7 py-3 text-white text-sm font-semibold rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg hover:opacity-90 transition"
          >
            Create Your Store
            <ArrowUpRight size={16} />
          </a>

          <a
            href="#services"
            className="inline-flex items-center gap-2 px-7 py-3 text-sm font-semibold rounded-full border border-slate-300 bg-white/60 text-slate-700 hover:bg-gray-100 transition"
          >
            Explore Demo
            <ArrowUpRight size={16} />
          </a>
        </motion.div>

        {/* Trust Section
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex items-center justify-center gap-4 flex-wrap"
        >
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <img
                key={i}
                src={`/images/avatar-${i}.jpg`}
                alt="Client"
                className="w-9 h-9 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>

          <div className="text-left">
            <div className="flex gap-1">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
              ))}
              <Star size={14} className="text-yellow-400" />
            </div>

            <p className="text-xs text-gray-500">
              Trusted by <span className="font-semibold text-gray-800">1000+ creators</span>
            </p>
          </div>
        </motion.div> */}
      </div>
    </section>
  );
};

export default HeroSection;
