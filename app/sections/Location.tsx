"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const landmarks = [
  { name: "Metro Station", distance: "0.4" },
  { name: "Kharghar Railway Station", distance: "3.6" },
  { name: "Sion-Panvel Highway", distance: "9.2" },
  { name: "Navi Mumbai Intl. Airport", distance: "10.5" },
  { name: "MTHL Atal Setu", distance: "31.5" },
];

export default function Location() {
  return (
    <section id="location" className="bg-[#090909] py-40">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-16">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-24 max-w-4xl text-center"
        >
          <p className="mb-6 uppercase tracking-[0.45em] text-[#D4AF37]">
            Location Advantage
          </p>

          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-5xl uppercase leading-tight text-white md:text-6xl"
          >
            Access everything
            <br />
            that matters with ease
          </h2>

          <div className="mx-auto my-8 h-px w-40 bg-[#D4AF37]/60" />

          <p className="mx-auto max-w-3xl text-lg leading-9 text-white/70">
            Strategically positioned at Kharghar’s prime location – Sector 11
          </p>
        </motion.div>

        {/* Map */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative overflow-hidden rounded-[40px]"
        >
          <Image
            src="/images/location/location-map.jpg"
            alt="Location map of The Reservé, Sector 11, Kharghar"
            width={2826}
            height={2007}
            sizes="(min-width: 1440px) 1440px, 100vw"
            className="w-full"
          />
        </motion.div>

        {/* Major Landmarks */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <h3
            style={{ fontFamily: "var(--font-heading)" }}
            className="mb-10 text-center text-3xl uppercase tracking-[0.25em] text-white md:text-4xl"
          >
            Major Landmarks
          </h3>

          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="grid grid-cols-2 divide-y divide-white/10 md:grid-cols-3 md:divide-y-0 md:divide-x lg:grid-cols-5">
              {landmarks.map((item) => (
                <div key={item.name} className="p-8 text-center">
                  <h4
                    style={{ fontFamily: "var(--font-heading)" }}
                    className="text-5xl text-[#D4AF37]"
                  >
                    {item.distance}
                  </h4>

                  <p className="mt-2 text-sm uppercase tracking-[0.3em] text-white/60">
                    Km
                  </p>

                  <p className="mt-5 text-lg text-white">{item.name}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-20 flex justify-center"
        >
          <a
            href="https://www.google.com/maps/place/Platinum+The+Reserve/@19.0398034,73.0708831,17z/data=!4m14!1m7!3m6!1s0x3be7c3006a8c1687:0x7ab97d30e357bc94!2sPlatinum+The+Reserve!8m2!3d19.0398034!4d73.073458!16s%2Fg%2F11vpmwnr8k!3m5!1s0x3be7c3006a8c1687:0x7ab97d30e357bc94!8m2!3d19.0398034!4d73.073458!16s%2Fg%2F11vpmwnr8k?entry=ttu&g_ep=EgoyMDI2MDcyOS4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#D4AF37] px-10 py-5 text-sm font-semibold uppercase tracking-[0.25em] text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_60px_rgba(212,175,55,0.35)]"
          >
            Get Directions
          </a>
        </motion.div>

      </div>
    </section>
  );
}
