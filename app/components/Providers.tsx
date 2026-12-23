"use client";

import { ReactNode } from "react";

import Loader from "./Loader";
import SmoothScroll from "./SmoothScroll";
import LuxuryModal from "./LuxuryModal";

import { ModalProvider } from "../context/ModalContext";

export default function Providers({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ModalProvider>
      <Loader loading={false} />

      <SmoothScroll />

      {children}

      <LuxuryModal />
    </ModalProvider>
  );
}