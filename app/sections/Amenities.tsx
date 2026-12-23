"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const amenities = [
  "Private Club",
  "Swimming Pool",
  "Sky Lounge",
  "Landscaped Gardens",
  "Multipurpose Lawn",
  "Multipurpose Court",
];

export default function Amenities() {
  return (
    <section id="amenities" className="bg-[#0A0A0A] py-40 text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.45em] text-[#B89B5E]">
            Curated Amenities
          </p>

          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-5xl md:text-7xl"
          >
            Every amenity
            <br />
            crafted with purpose.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-9 text-white/70">
            Spaces thoughtfully designed to enrich wellness,
            recreation and everyday luxury.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 overflow-hidden rounded-[40px]"
        >
          <Image
            src="/images/amenities/amenities.jpg"
            alt="Amenities"
            width={1800}
            height={1100}
            className="w-full transition duration-700 hover:scale-105"
          />
        </motion.div>

        <ul className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-10">
          {amenities.map((item) => (
            <li
              key={item}
              style={{ fontFamily: "var(--font-heading)" }}
              className="rounded-[20px] border border-white/10 bg-white/5 px-8 py-8 text-2xl text-white/80 transition-colors duration-300 hover:border-[#B89B5E] lg:px-10 lg:py-10 lg:text-3xl"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}