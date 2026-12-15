
"use client";

import { motion } from "framer-motion";
import { Bot, Factory, Cpu } from "lucide-react";

const industries = [
  {
    priority: "PRIMARY FOCUS",
    title: "Robotics & Industrial Automation",
    description:
      "Robotics OEMs, warehouse automation providers, AMR/AGV businesses, industrial robotics, machine-vision firms and automation integrators.",
    icon: Bot,
    primary: true,
  },
  {
    priority: "SECONDARY FOCUS",
    title: "Manufacturing & Engineering",
    description:
      "Established specialist manufacturers, engineering solution providers and B2B equipment businesses.",
    icon: Factory,
    primary: false,
  },
  {
    priority: "SELECTIVE FOCUS",
    title: "B2B SaaS, AI & Technology",
    description:
      "Technology companies selling complex solutions to enterprise, manufacturing, logistics or industrial buyers.",
    icon: Cpu,
    primary: false,
  },
];

export default function IndustriesSection() {
  return (
    <div className="max-w-7xl mx-auto mt-12 md:mt-16 px-4 pb-8 md:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full text-center"
      >
        {/* Section Heading */}
        <p className="text-brand-purple text-xs font-semibold tracking-[0.2em] uppercase mb-3">
          Industries We Specialize In
        </p>

        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-10 md:mb-12">
          Focused Expertise Across Complex B2B Markets
        </h2>

        {/* Industry Priority Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 max-w-6xl mx-auto">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.priority}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className={`group relative flex flex-col items-start text-left p-6 md:p-7 lg:p-8 rounded-2xl border transition-all duration-300 min-h-[300px] ${
                ind.primary
                  ? "border-brand-purple/60 bg-brand-purple/10 shadow-lg shadow-purple-900/20 hover:border-fuchsia-400/70 hover:shadow-purple-900/30"
                  : "border-white/10 bg-[#0c0a12]/80 hover:border-brand-purple/50 hover:bg-brand-purple/[0.06]"
              }`}
            >
              {/* Priority Label */}
              <span
                className={`inline-flex items-center rounded-full px-3 py-1.5 text-[10px] font-bold tracking-[0.16em] mb-7 ${
                  ind.primary
                    ? "bg-brand-purple/20 text-fuchsia-300 border border-brand-purple/30"
                    : "bg-white/[0.04] text-brand-purple border border-brand-purple/20"
                }`}
              >
                {ind.priority}
              </span>

              {/* Industry Icon */}
              <div
                className={`mb-5 transition-transform duration-300 group-hover:scale-110 ${
                  ind.primary ? "text-fuchsia-400" : "text-brand-purple"
                }`}
              >
                <ind.icon
                  className="w-9 h-9"
                  strokeWidth={1.6}
                />
              </div>

              {/* Industry Name */}
              <h3 className="text-xl font-bold text-white mb-4 leading-snug">
                {ind.title}
              </h3>

              {/* Industry Description */}
              <p className="text-sm text-gray-300 leading-relaxed">
                {ind.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
