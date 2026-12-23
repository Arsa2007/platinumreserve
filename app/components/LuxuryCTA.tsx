"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Clock3,
} from "lucide-react";

import { useModal } from "../context/ModalContext";

export default function LuxuryCTA() {
  const { openEnquiry } = useModal();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
        scale: 0.96,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      viewport={{ once: true }}
      transition={{
        duration: 0.8,
      }}
      className="
        relative
        overflow-hidden
        rounded-[34px]
        border
        border-[#D4AF37]/20
        bg-gradient-to-br
        from-[#171512]
        via-[#111111]
        to-[#090909]
        p-10
        shadow-[0_30px_100px_rgba(0,0,0,.45)]
        backdrop-blur-xl
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#D4AF37]/50
        hover:shadow-[0_40px_120px_rgba(212,175,55,.18)]
      "
    >
      {/* Glow */}

      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

      {/* Small Title */}

      <p className="uppercase tracking-[0.45em] text-[#D4AF37]">
        By Invitation Only
      </p>

      {/* Heading */}

      <h2
        style={{
          fontFamily: "var(--font-heading)",
        }}
        className="mt-6 text-5xl leading-tight text-white"
      >
        Reserve Your
        <br />
        Private Experience
      </h2>

      {/* Description */}

      <p className="mt-8 max-w-lg text-lg leading-9 text-white/65">
        Discover The Reservé through an exclusive
        presentation with your dedicated luxury
        relationship manager.
      </p>

      {/* Divider */}

      <div className="my-10 h-px bg-white/10" />

      {/* Features */}

      <div className="space-y-6">

        {[
          "Private Site Tour",
          "Luxury Consultation",
          "Floor Plan Presentation",
          "Exclusive Launch Benefits",
        ].map((item) => (

          <div
            key={item}
            className="flex items-center gap-4"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37]">

              <Check
                size={18}
                className="text-black"
              />

            </div>

            <span className="text-lg text-white/85">
              {item}
            </span>

          </div>

        ))}

      </div>

      {/* Divider */}

      <div className="my-10 h-px bg-white/10" />

      {/* Trust */}

      <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5">

        <Clock3
          size={22}
          className="text-[#D4AF37]"
        />

        <div>

          <p className="text-white">
            Average Response Time
          </p>

          <p className="text-sm text-white/50">
            Within 30 Minutes
          </p>

        </div>

      </div>

      {/* Button */}

      <button
        onClick={openEnquiry}
        className="
          group
          mt-10
          flex
          w-full
          items-center
          justify-center
          gap-4
          rounded-full
          bg-[#D4AF37]
          px-8
          py-5
          text-sm
          font-semibold
          uppercase
          tracking-[0.35em]
          text-black
          transition-all
          duration-300
          hover:scale-[1.02]
          hover:shadow-[0_25px_80px_rgba(212,175,55,.35)]
        "
      >
        Book A Private Tour

        <ArrowRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-2"
        />

      </button>

    </motion.div>
  );
}