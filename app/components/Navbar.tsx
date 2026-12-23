"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Container from "./Container";
import { useModal } from "../context/ModalContext";

const navigation = [
  "Projects",
  "Lifestyle",
  "Amenities",
  // "Gallery",
  "Location",
];

export default function Navbar() {
  // ________________________________________
  //  ----------BACKEND--CHANGES-----------
  //_________________________________________
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch('http://localhost:5000/api/data')
      .then(res => res.json())
      .then(data => setMessage(data.message))
      .catch(err => setMessage(""));
  }, []);

  const [scrolled, setScrolled] = useState(false);
  const { openEnquiry } = useModal();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/25 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <Container>
        <div
          className={`flex items-center justify-between transition-all duration-500 ${
            scrolled ? "h-20" : "h-28"
          }`}
        >
          {/* Logo */}
          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
            className="group flex items-center transition-transform duration-300 hover:scale-105"
          >
            <Image
            src="/images/logo/logo.png"
            alt="The Reservé"
            width={140}
            height={56}
            priority
            className="h-14 w-auto object-contain transition-all duration-300 group-hover:opacity-90"
            />
          </button>

          {/* Navigation */}
          <nav className="hidden items-center gap-10 lg:flex">
            {navigation.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="group relative text-sm uppercase tracking-[0.25em] text-white/90 transition"
              >
                {item}
                <span className="absolute -bottom-2 left-0 h-px w-0 bg-[#C9A227] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* CTA & Backend Message Output */}
          <div className="hidden lg:flex items-center gap-6">
            
            {/* ---> BACKEND MESSAGE INSERTED HERE <--- */}
            <span className="text-xs text-white/60 font-mono tracking-widest">
              {message}
            </span>

            <button
              onClick={() => openEnquiry()}
              className="rounded-full bg-[#D4AF37] px-8 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-black transition-all duration-300 hover:scale-105 hover:bg-[#E0BC4B] hover:shadow-[0_20px_60px_rgba(212,175,55,0.35)]"
            >
              Book Visit
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
