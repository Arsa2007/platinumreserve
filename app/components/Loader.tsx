"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

interface LoaderProps {
  loading: boolean;
}

export default function Loader({
  loading,
}: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!loading) return;

    let current = 0;

    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 2;

      if (current >= 100) {
        current = 100;
        clearInterval(interval);
      }

      setProgress(current);
    }, 80);

    return () => clearInterval(interval);
  }, [loading]);

  return (
    <AnimatePresence>

      {loading && (

        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 1,
            },
          }}
          className="fixed inset-0 z-[999999] flex items-center justify-center bg-black"
        >

          <div className="w-full max-w-xl px-10">

            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 1,
              }}
              style={{
                fontFamily:
                  "var(--font-heading)",
              }}
              className="text-center text-6xl tracking-[0.15em] text-white"
            >
              THE RESERVÉ
            </motion.h1>

            <motion.p
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 0.5,
              }}
              className="mt-5 text-center uppercase tracking-[0.5em] text-[#B89B5E]"
            >
              Crafted Beyond Luxury
            </motion.p>

            {/* Progress */}

            <div className="mt-16 h-[2px] w-full overflow-hidden rounded-full bg-white/10">

              <motion.div
                animate={{
                  width: `${progress}%`,
                }}
                transition={{
                  ease: "easeOut",
                }}
                className="h-full bg-[#B89B5E]"
              />

            </div>

            <motion.div
              key={progress}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              className="mt-6 text-center text-lg text-white/70"
            >
              {progress}%
            </motion.div>

          </div>

        </motion.div>

      )}

    </AnimatePresence>
  );
}