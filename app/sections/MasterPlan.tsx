"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const hotspots = [
  {
    id: 1,
    title: "Multi-Purpose Court",
    x: "32%",
    y: "37%",
  },

 // {
 //   id: 2,
  //  title: "Clubhouse",
  //  description:
   //   "The social heart of The Reserve featuring indoor lounge spaces and premium amenities.",
  //  x: "50%",
  //  y: "46%",
  // }, 

  {
    id: 3,
    title: "Kids Pool",
    x: "65%",
    y: "32%",
  },

  {
    id: 4,
    title: "Swimming Pool",
    x: "72%",
    y: "38%",
  },

  {
    id: 5,
    title: "Kids Play Area",
    x: "32%",
    y: "61%",
  },

  {
    id: 6,
    title: "Landscaped Garden",
    x: "74%",
    y: "61%",
  },

    {
    id: 7,
    title: "Trellis With Seats",
    x: "40.4%",
    y: "67%",
  },

      {
    id: 8,
    title: "Jogging Track",
    x: "49.2%",
    y: "65%",
  },

   {
    id: 9,
    title: "Multi-Purpose Lawn",
    x: "52%",
    y: "61%",
  },

];

export default function MasterPlan() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="masterplan"
      className="bg-white py-40 text-black"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 xl:px-16">

        {/* Heading */}

        <div className="mx-auto mb-20 max-w-3xl text-center">

          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.45em] text-[#B89B5E]">
            Interactive Master Plan
          </p>

          <h2
            style={{ fontFamily: "var(--font-heading)" }}
            className="text-5xl leading-tight md:text-7xl"
          >
            Planned To
            <br />
            Perfection
          </h2>

          <p className="mt-8 text-lg leading-9 text-neutral-600">
            Discover every important destination within
            The Reserve by interacting directly with the
            master plan.
          </p>

        </div>

        {/* Master Plan */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[40px] shadow-2xl"
        >

          <Image
            src="/images/masterplan/masterplan.jpg"
            alt="Master Plan"
            width={1800}
            height={1200}
            className="w-full"
          />

          {/* Hotspots */}

          {hotspots.map((spot) => (

            <button
              key={spot.id}
              onMouseEnter={() => setActive(spot.id)}
              onMouseLeave={() => setActive(null)}
              onClick={() =>
                setActive(active === spot.id ? null : spot.id)
              }
              className="absolute"
              style={{
                left: spot.x,
                top: spot.y,
              }}
            >

              {/* Pulse */}

              <div className="relative flex h-6 w-6 items-center justify-center">

                <span className="absolute h-6 w-6 animate-ping rounded-full bg-[#B89B5E]/40" />

                <span className="relative flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#B89B5E] shadow-xl">

                  <span className="h-2 w-2 rounded-full bg-white" />

                </span>

              </div>

              {/* Tooltip */}

              <AnimatePresence>

                {active === spot.id && (

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 15,
                      scale: 0.95,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      y: 15,
                      scale: 0.95,
                    }}
                    transition={{
                      duration: 0.25,
                    }}
                    className="absolute bottom-10 left-1/2 z-20 w-64 -translate-x-1/2 rounded-2xl bg-white p-5 text-left shadow-2xl"
                  >

                    <h3
                      style={{ fontFamily: "var(--font-heading)" }}
                      className="text-2xl text-black"
                    >
                      {spot.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-neutral-600">
                      {spot.description}
                    </p>

                  </motion.div>

                )}

              </AnimatePresence>

            </button>

          ))}

        </motion.div>

      </div>
    </section>
  );
}