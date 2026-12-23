"use client";

import LuxuryCTA from "../components/LuxuryCTA";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#090909] py-40"
    >
      {/* Background Glow */}

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[180px]" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-24 px-6 md:px-10 xl:grid-cols-2 xl:px-16">

        {/* Left Side */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p className="mb-5 uppercase tracking-[0.45em] text-[#D4AF37]">
            Enquire Now
          </p>

          <h2
            style={{
              fontFamily: "var(--font-heading)",
            }}
            className="text-5xl leading-tight text-white md:text-7xl"
          >
            Begin Your
            <br />
            Journey Home.
          </h2>

          <p className="mt-8 max-w-lg text-lg leading-9 text-white/70">
            Connect with our relationship managers
            to schedule a private presentation or
            an exclusive site visit.
          </p>

          {/* Contact Details */}

          <div className="mt-14 space-y-8">

            {/* Phone */}

            <div className="flex items-start gap-5">

              <div className="rounded-full bg-[#D4AF37] p-3">

                <Phone
                  size={20}
                  className="text-black"
                />

              </div>

              <div>

                <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                  Phone
                </p>

                <p className="mt-2 text-xl text-white">
                  +91 89768 26677
                </p>

              </div>

            </div>

            {/* Email */}

            <div className="flex items-start gap-5">

              <div className="rounded-full bg-[#D4AF37] p-3">

                <Mail
                  size={20}
                  className="text-black"
                />

              </div>

              <div>

                <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                  Email
                </p>

                <p className="mt-2 text-xl text-white">
                  sales@platinumgroup.co.in
                </p>

              </div>

            </div>

            {/* Address */}

            <div className="flex items-start gap-5">

              <div className="rounded-full bg-[#D4AF37] p-3">

                <MapPin
                  size={20}
                  className="text-black"
                />

              </div>

              <div>

                <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                  Address
                </p>

                <p className="mt-2 max-w-sm text-xl text-white">
                  The Reservé,
                  <br />
                  Plot No. 90, Block G, Sector 11,
                  <br />
                  Kharghar, Panvel, Maharashtra 410210
                </p>

              </div>

            </div>

          </div>

        </motion.div>

        {/* Right Side */}

        <motion.div
          initial={{
            opacity: 0,
            x: 60,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          <LuxuryCTA />

        </motion.div>

      </div>

    </section>
  );
}