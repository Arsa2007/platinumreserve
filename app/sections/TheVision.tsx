"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function TheVision() {
  return (
    <section
      id="vision"
      className="bg-white py-40 text-black"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}

        <div className="max-w-4xl">

          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.45em] text-[#B89B5E]">
            The Vision
          </p>

          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-5xl leading-tight md:text-7xl"
          >
            A Vision
            <br />
            Beyond Living
          </h2>

          <p className="mt-8 max-w-3xl text-lg leading-9 text-neutral-600">
            Every Platinum Group residence is envisioned as a timeless
            landmark where architecture, nature and refined living come
            together to create extraordinary experiences.
          </p>

        </div>

        {/* Content */}

        <div className="mt-24 grid gap-20 lg:grid-cols-2 lg:items-stretch">

          {/* Image */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden rounded-[32px]"
          >
            <Image
              src="/images/vision/vision2.jpg"
              alt="The Vision"
              width={900}
              height={1100}
              className="w-full rounded-[32px] object-cover transition duration-700 hover:scale-105"
            />
          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >

            <h3
              style={{ fontFamily: "var(--font-heading)" }}
              className="text-4xl leading-tight lg:text-5xl lg:leading-tight"
            >
              Crafted around
              <br />
              timeless luxury.
            </h3>

            <p className="mt-8 text-lg leading-9 text-neutral-600">
              The Reserve is more than a luxury residence.
              It is a thoughtfully curated destination where
              architecture, wellness and nature seamlessly
              blend together to create an extraordinary lifestyle.
            </p>

            <div className="mt-12 space-y-5">

              <div className="flex items-center gap-4">
                <span className="h-2 w-2 rounded-full bg-[#B89B5E]" />
                <span>Timeless Architecture</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="h-2 w-2 rounded-full bg-[#B89B5E]" />
                <span>Curated Luxury Lifestyle</span>
              </div>

              <div className="flex items-center gap-4">
                <span className="h-2 w-2 rounded-full bg-[#B89B5E]" />
                <span>Designed Around Nature</span>
              </div>

            </div>

            {/* <button className="mt-14 rounded-full bg-[#B89B5E] px-8 py-4 font-semibold uppercase tracking-[0.2em] text-black transition hover:scale-105">
              Explore The Reserve
            </button> */}

          </motion.div>

        </div>

      </div>
    </section>
  );
}