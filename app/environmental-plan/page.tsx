import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import Container from "../components/Container";
import Footer from "../sections/Footer";
import EnvironmentalViewer from "./EnvironmentalViewer";

export const metadata = {
  title: "Environmental Plan | THE RESERVÉ",
  description:
    "Environmental clearance, consent and compliance documents for The Reservé by Platinum Group.",
};

export default function EnvironmentalPlanPage() {
  return (
    <>
      <header className="border-b border-white/10 bg-[#090909]">
        <Container>
          <div className="flex h-24 items-center justify-between">
            <Link
              href="/"
              className="group flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-white/80 transition hover:text-[#D4AF37]"
            >
              <ArrowLeft
                size={18}
                className="transition group-hover:-translate-x-1"
              />
              Back to Home
            </Link>

            {/* <p className="hidden text-sm uppercase tracking-[0.4em] text-[#D4AF37] sm:block">
              The Reservé
            </p> */}
          </div>
        </Container>
      </header>

      <main className="relative overflow-hidden bg-[#090909] py-20 lg:py-28">
        <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#D4AF37]/10 blur-[160px]" />

        <Container className="relative">
          <div className="mb-14 max-w-3xl">
            <p className="mb-5 uppercase tracking-[0.45em] text-[#D4AF37]">
              Platinum Group
            </p>

            <h1
              style={{ fontFamily: "var(--font-heading)" }}
              className="text-5xl text-white md:text-7xl"
            >
              Environmental Plan
            </h1>

            <p className="mt-6 text-lg leading-8 text-white/60">
              Our statutory approvals and compliance records for Platinum the
              Reserve, Plot No. 90, Sector 11, Kharghar. Select a document to
              open it in a new tab to read it.
            </p>
          </div>

          <EnvironmentalViewer />
        </Container>
      </main>

      <Footer />
    </>
  );
}
