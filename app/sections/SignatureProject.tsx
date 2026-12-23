"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const stats = [
  {
    value: "1 Acre",
    label: "Private Estate",
  },
  {
    value: "Low Density",
    label: "Project",
  },
  {
    value: "Premium",
    label: "Residences",
  },
];

export default function SignatureProject() {
  return (
    <section
      id="projects"
      className="bg-[#0A0A0A] py-40"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <div className="mx-auto max-w-4xl text-center">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.45em] text-[#B89B5E]">
            Signature Project
          </p>

          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-5xl md:text-7xl"
          >
            THE RESERVE
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-9 text-white/70">
            A landmark destination where timeless architecture,
            curated luxury and exceptional craftsmanship come
            together to redefine premium living.
          </p>

        </div>

        {/* Image */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 overflow-hidden rounded-[40px]"
        >

          <Image
            src="/images/projects/reserve.jpg"
            alt="The Reserve"
            width={1800}
            height={1100}
            className="w-full transition duration-700 hover:scale-105"
          />

        </motion.div>

        {/* Stats */}

        <div className="mt-20 grid gap-10 border-t border-white/10 pt-14 md:grid-cols-3">

          {stats.map((item) => (

            <div
              key={item.value}
              className="text-center"
            >

              <h3
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-5xl"
              >
                {item.value}
              </h3>

              <p className="mt-3 uppercase tracking-[0.25em] text-white/60">

                {item.label}

              </p>

            </div>

          ))}

        </div>

        {/* Button */}

        <div className="mt-16 text-center">

          {/* <button className="rounded-full bg-[#B89B5E] px-10 py-4 font-semibold uppercase tracking-[0.2em] text-black transition duration-300 hover:scale-105">
            Explore Project
          </button> */}

        </div>

      </div>
    </section>
  );
}