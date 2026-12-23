"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

export type ModalType =
  | "enquiry"
  | "floorplan"
  | null;

type ModalContextType = {
  activeModal: ModalType;

  openEnquiry: () => void;

  openFloorPlan: () => void;

  closeModal: () => void;
};

const ModalContext = createContext<
  ModalContextType | undefined
>(undefined);

export function ModalProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeModal, setActiveModal] =
    useState<ModalType>(null);

  const openEnquiry = useCallback(() => {
    setActiveModal("enquiry");
  }, []);

  const openFloorPlan = useCallback(() => {
    setActiveModal("floorplan");
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  return (
    <ModalContext.Provider
      value={{
        activeModal,
        openEnquiry,
        openFloorPlan,
        closeModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error(
      "useModal must be used inside ModalProvider"
    );
  }

  return context;
}