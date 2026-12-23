"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const features = [
  "Indoor Golf Simulator",
  "Equipped Gymnasium",
  "Banquet Hall",
  "Library",
  "Clubhouse",
  "Indoor Toddlers Play Area",
];

export default function Lifestyle() {
  return (
    <section
  id="lifestyle"
  className="scroll-mt-32 bg-white py-40 text-black"
>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        <div className="mx-auto max-w-3xl text-center">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.45em] text-[#B89B5E]">
            Lifestyle Experience
          </p>

          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-5xl md:text-7xl"
          >
            Every moment
            <br />
            deserves luxury.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-9 text-neutral-600">
            Thoughtfully curated spaces designed to inspire
            wellness, connection and unforgettable experiences.
          </p>

        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 overflow-hidden rounded-[40px]"
        >

          <Image
            src="/images/lifestyle/lifestyle.jpg"
            alt="Lifestyle"
            width={1800}
            height={1000}
            className="w-full transition duration-700 hover:scale-105"
          />

        </motion.div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((item) => (

            <div
              key={item}
              className="rounded-2xl border border-neutral-200 p-8 transition duration-300 hover:border-[#B89B5E]"
            >

              <h3
                style={{ fontFamily: "var(--font-heading)" }}
                className="text-3xl"
              >
                {item}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}