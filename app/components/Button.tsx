import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "gold" | "outline";
}

export default function Button({
  children,
  variant = "gold",
}: ButtonProps) {
  const variants = {
    gold:
      "bg-[#C9A227] text-black hover:bg-[#d9b548] hover:-translate-y-0.5",

    outline:
      "border border-white/30 bg-white/5 text-white backdrop-blur-md hover:bg-white hover:text-black",
  };

  return (
    <button
      className={`rounded-full px-7 py-3 text-sm font-semibold uppercase tracking-[0.22em] transition-all duration-300 ${variants[variant]}`}
    >
      {children}
    </button>
  );
}