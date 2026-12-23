"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowRight, Building2 } from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

import { useModal } from "../context/ModalContext";

export default function Footer() {
  const { openEnquiry } = useModal();

  return (
    <footer className="relative overflow-hidden bg-[#040404]">

      {/* Gold Glow */}

      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[180px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 py-28 md:px-10 xl:px-16">

        {/* Brand */}

        <div className="text-center">

          {/* <p className="mb-6 uppercase tracking-[0.55em] text-[#D4AF37]">
            Platinum Group
          </p> */}

          <Image
            src="/images/logo/logo.png"
            alt="The Reservé – Sector 11, Kharghar"
            width={1152}
            height={457}
            className="mx-auto h-auto w-[260px] md:w-[360px]"
          />

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-10 text-white/60">
            Crafted beyond luxury.
            Every residence reflects timeless architecture,
            refined living and extraordinary experiences.
          </p>

        </div>

        {/* Divider */}

        <div className="mx-auto my-20 h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent" />

        {/* Columns */}

        <div className="grid gap-16 md:grid-cols-3">

          {/* Navigation */}

          <div>

            <h3 className="mb-8 uppercase tracking-[0.35em] text-[#D4AF37]">
              Explore
            </h3>

            <div className="space-y-5">

              <Link
                href="/#vision"
                className="block text-white/70 transition hover:text-[#D4AF37]"
              >
                Vision
              </Link>

              <Link
                href="/#project"
                className="block text-white/70 transition hover:text-[#D4AF37]"
              >
                Project
              </Link>

              <Link
                href="/#lifestyle"
                className="block text-white/70 transition hover:text-[#D4AF37]"
              >
                Lifestyle
              </Link>

              <Link
                href="/#amenities"
                className="block text-white/70 transition hover:text-[#D4AF37]"
              >
                Amenities
              </Link>

              <Link
                href="/#masterplan"
                className="block text-white/70 transition hover:text-[#D4AF37]"
              >
                Master Plan
              </Link>

              {/* <Link
                href="/#gallery"
                className="block text-white/70 transition hover:text-[#D4AF37]"
              >
                Gallery
              </Link> */}

              <Link
                href="/#contact"
                className="block text-white/70 transition hover:text-[#D4AF37]"
              >
                Contact
              </Link>

              <Link
                href="/environmental-plan"
                className="block text-white/70 transition hover:text-[#D4AF37]"
              >
                Environmental Plan
              </Link>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-8 uppercase tracking-[0.35em] text-[#D4AF37]">
              Contact
            </h3>

            <div className="space-y-8">

              <div>

                <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                  Phone
                </p>

                <p className="mt-2 text-xl text-white">
                  +91 89768 26677
                </p>

              </div>

              <div>

                <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                  Email
                </p>

                <p className="mt-2 text-xl text-white">
                  sales@platinumgroup.co.in
                </p>

              </div>

              <div>

                <p className="text-sm uppercase tracking-[0.3em] text-white/40">
                  Address
                </p>

                <p className="mt-2 text-xl text-white">
                  Plot No. 90, Block G,
                   Sector 11, Kharghar, Panvel, 
                   Maharashtra 410210
                </p>

              </div>

            </div>

          </div>

          {/* Follow + MahaRERA */}

          <div>

            <h3 className="mb-8 uppercase tracking-[0.35em] text-[#D4AF37]">
              Follow Us
            </h3>

            {/* Social icons */}

            <div className="flex items-center gap-4">

              {/* TODO: replace "#" with your Facebook and YouTube page links */}

              <a
                href="#"
                aria-label="Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#3b5998] text-white transition hover:scale-110"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="https://www.instagram.com/the_platinumgroup_?igsh=ZHRmdmF4aDNrMHlo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white transition hover:scale-110"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e62117] text-white transition hover:scale-110"
              >
                <FaYoutube size={20} />
              </a>

              <a
                href="https://www.linkedin.com/company/the-platinum-group-nm/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0a66c2] text-white transition hover:scale-110"
              >
                <FaLinkedinIn size={18} />
              </a>

            </div>

            {/* Platinum Group logo */}

            <Image
              src="/images/logo/platinum-group.png"
              alt="Platinum Group"
              width={1000}
              height={70}
              className="mt-2 h-[180px] w-[300px]"
            />

            {/* MahaRERA */}

            {/* { <div className="mt-2 flex items-center gap-3">

            np

              <h4 className="text-xl font-semibold text-white">
                MahaRERA Details
              </h4>

            </div> } */}

            <div className="mt-6 flex flex-wrap items-center gap-6">

              <div className="rounded-sm bg-white p-1.5">
                <Image
                  src="/images/rera/maharera-qr.jpg"
                  alt="MahaRERA registration QR code"
                  width={246}
                  height={246}
                  className="h-auto w-[120px]"
                />
              </div>

              <div className="text-white/80">

                <p>MahaRERA Reg. No. -</p>

                <p className="mt-1 text-[#D4AF37]">P52000078185</p>

                <p className="mt-2 text-white/60">Available at</p>

                <a
                  href="https://www.maharera.maharashtra.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#D4AF37]"
                >
                  maharera.maharashtra.gov.in
                </a>

              </div>

            </div>

          </div>

        </div>

        {/* CTA */}

        <div className="my-24 flex flex-col items-center">

          <p className="mb-8 text-center text-lg text-white/50">
            Experience luxury living in its finest form.
          </p>

          <button
            onClick={openEnquiry}
            className="group flex items-center gap-4 rounded-full bg-[#D4AF37] px-10 py-5 font-semibold uppercase tracking-[0.25em] text-black transition-all duration-300 hover:scale-105 hover:shadow-[0_25px_80px_rgba(212,175,55,0.35)]"
          >

            Book A Private Tour

            <ArrowRight
              size={18}
              className="transition group-hover:translate-x-1"
            />

          </button>

        </div>

        {/* Divider */}

        <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

        {/* Bottom */}

        <div className="mt-10 flex flex-col items-center justify-between gap-8 md:flex-row">

          <p className="text-sm tracking-[0.15em] text-white/40">
            © {new Date().getFullYear()} Platinum Group.
            All Rights Reserved.
          </p>

          <button
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="group flex items-center gap-3 rounded-full border border-white/10 px-6 py-3 text-white transition-all duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-black"
          >

            Back To Top

            <ArrowUp
              size={18}
              className="transition group-hover:-translate-y-1"
            />

          </button>

        </div>

      </div>

    </footer>
  );
}