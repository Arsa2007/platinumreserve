"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Crown,
  CheckCircle2,
  Loader2,
  CalendarDays,
  Download,
  ArrowRight,
  FileText,
} from "lucide-react";

import { useModal } from "../context/ModalContext";
``
export default function LuxuryModal() {
  const {
    activeModal,
    closeModal,
    openEnquiry,
  } = useModal();

  const isOpen = activeModal !== null;

  const isFloorPlan =
    activeModal === "floorplan";

  const [loading, setLoading] =
    useState(false);

  const [success, setSuccess] =
    useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    residence: "",
    date: "",
    message: "",
    privacy: false,
  });

  /* ======================================
      AUTO ENQUIRY POPUP
  ====================================== */

  useEffect(() => {
    const shown = sessionStorage.getItem(
      "reserve-auto-popup"
    );

    if (shown) return;

    const timer = setTimeout(() => {
      openEnquiry();

      sessionStorage.setItem(
        "reserve-auto-popup",
        "true"
      );
    }, 10000);

    return () => clearTimeout(timer);
  }, [openEnquiry]);

  /* ======================================
      LOCK BODY SCROLL
  ====================================== */

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  /* ======================================
      ESC CLOSE
  ====================================== */

  useEffect(() => {
    const handleKey = (
      e: KeyboardEvent
    ) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    window.addEventListener(
      "keydown",
      handleKey
    );

    return () =>
      window.removeEventListener(
        "keydown",
        handleKey
      );
  }, [closeModal]);

  /* ======================================
      SUBMIT
  ====================================== */

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    await new Promise((resolve) =>
      setTimeout(resolve, 2000)
    );

    if (isFloorPlan) {
      const link =
        document.createElement("a");

      link.href =
        "/floorplans/The-Reserve-Floor-Plan.pdf";

      link.download =
        "The-Reserve-Floor-Plan.pdf";

      link.click();
    }

    setLoading(false);

    setSuccess(true);
  }

  /* ======================================
      RESET
  ====================================== */

  function handleClose() {
    closeModal();

    setTimeout(() => {
      setSuccess(false);

      setLoading(false);

      setForm({
        name: "",
        email: "",
        phone: "",
        residence: "",
        date: "",
        message: "",
        privacy: false,
      });
    }, 250);
  }

  return (
    <AnimatePresence>

      {isOpen && (

        <motion.div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 p-5 backdrop-blur-md"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: .35,
          }}
          onClick={handleClose}
        >

          <motion.div
            onClick={(e) =>
              e.stopPropagation()
            }
            initial={{
              opacity: 0,
              y: 60,
              scale: .96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 40,
              scale: .96,
            }}
            transition={{
              duration: .45,
            }}
            className="
              relative
              flex
              h-[90vh]
              w-full
              max-w-[1450px]
              overflow-hidden
              rounded-[34px]
              bg-[#F8F6F2]
              shadow-[0_70px_200px_rgba(0,0,0,.45)]
            "
          >

            {/* Close */}

            <button
              onClick={handleClose}
              className="
                absolute
                right-8
                top-8
                z-50
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-full
                border
                border-[#D4AF37]/40
                bg-white/70
                text-[#B89B5E]
                backdrop-blur
                transition-all
                duration-300
                hover:bg-[#B89B5E]
                hover:text-white
              "
            >
              <X size={20} />
            </button>

                        {/* ==========================================
                    LEFT LUXURY PANEL
            ========================================== */}

            <div className="relative hidden w-[42%] flex-shrink-0 overflow-hidden lg:block">

              {/* Background Image */}

              <Image
                src="/images/gallery/06.jpg"
                alt="The Reservé"
                fill
                priority
                className="object-cover"
              />

              {/* Luxury Overlay */}

              <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/45 to-black/90" />

              {/* Gold Glow */}

              <div className="absolute -left-20 top-24 h-72 w-72 rounded-full bg-[#D4AF37]/15 blur-[120px]" />

              <div className="absolute -right-16 bottom-10 h-64 w-64 rounded-full bg-[#D4AF37]/10 blur-[120px]" />

              {/* Floating Crown */}

              <motion.div
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 3, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                }}
                className="
                  absolute
                  left-14
                  top-14
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-[28px]
                  border
                  border-[#D4AF37]/30
                  bg-white/10
                  backdrop-blur-xl
                "
              >
                <Crown
                  size={42}
                  className="text-[#D4AF37]"
                />
              </motion.div>

              {/* Vertical Gold Line */}

              <div className="absolute left-26 top-44 h-24 w-px bg-[#D4AF37]/70" />

              {/* Bottom Content */}

              <div className="absolute bottom-14 left-14 right-14">

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 40,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: .2,
                  }}
                >

                  <div className="ml-15">

  <p className="mt-2 max-w-sm text-lg leading-9 text-white/75">

    Crafted beyond luxury.
    Discover an address where
    timeless architecture,
    curated amenities,
    and exceptional privacy
    redefine premium living.

  </p>

</div>
                </motion.div>

                {/* Luxury Badge */}

                <motion.div
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    delay: .35,
                  }}
                  className="
                    mt-12
                    inline-flex
                    rounded-full
                    border
                    border-white/20
                    bg-white/10
                    px-6
                    py-3
                    backdrop-blur-xl
                  "
                >

                  <span className="text-xs uppercase tracking-[0.35em] text-white">

                    By Invitation Only

                  </span>

                </motion.div>

                {/* Statistics */}

              
              </div>

            </div>

            {/* ==========================================
                    RIGHT PANEL STARTS
            ========================================== */}

            <div className="flex flex-1 flex-col bg-[#F8F6F2]">

              <div className="h-full overflow-y-auto">

                <div className="mx-auto max-w-xl px-10 py-14 xl:px-16">

                                    {/* Header */}

                  <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <p className="uppercase tracking-[0.45em] text-[#B89B5E]">

                      {isFloorPlan
                        ? "Exclusive Download"
                        : "Private Presentation"}

                    </p>

                    <h2
                      style={{
                        fontFamily: "var(--font-heading)",
                      }}
                      className="mt-5 text-5xl leading-none text-neutral-900 xl:text-6xl"
                    >

                      {success
                        ? "Thank You"
                        : isFloorPlan
                        ? "Download Floor Plan"
                        : "Book Your Private Tour"}

                    </h2>

                    {!success && (
                      <p className="mt-7 text-lg leading-8 text-neutral-500">

                        {isFloorPlan
                          ? "Fill in your details to instantly access the premium floor plan brochure."
                          : "Schedule an exclusive presentation with our luxury relationship manager."}

                      </p>
                    )}
                  </motion.div>

                  {/* ==========================================
                            SUCCESS STATE
                  ========================================== */}

                  {success ? (

                    <motion.div
                      initial={{
                        opacity: 0,
                        scale: .9,
                      }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                      }}
                      className="mt-14 text-center"
                    >

                      <div
                        className="
                          mx-auto
                          flex
                          h-28
                          w-28
                          items-center
                          justify-center
                          rounded-full
                          bg-[#B89B5E]/10
                        "
                      >

                        <CheckCircle2
                          size={62}
                          className="text-[#B89B5E]"
                        />

                      </div>

                      <h3
                        style={{
                          fontFamily: "var(--font-heading)",
                        }}
                        className="mt-8 text-5xl text-neutral-900"
                      >

                        Success

                      </h3>

                      <p className="mx-auto mt-6 max-w-md text-lg leading-8 text-neutral-500">

                        {isFloorPlan
                          ? "Your brochure has started downloading."
                          : "Our relationship manager will contact you shortly."}

                      </p>

                      <button
                        onClick={handleClose}
                        className="
                          mt-12
                          rounded-full
                          bg-[#B89B5E]
                          px-10
                          py-5
                          text-sm
                          font-semibold
                          uppercase
                          tracking-[0.35em]
                          text-white
                          transition-all
                          duration-300
                          hover:scale-[1.02]
                        "
                      >

                        Close

                      </button>

                    </motion.div>

                  ) : (

                    <form
                      onSubmit={handleSubmit}
                      className="mt-12 space-y-8"
                    >

                      {/* Name */}

                      <InputField
                        label="Full Name"
                        value={form.name}
                        onChange={(v) =>
                          setForm({
                            ...form,
                            name: v,
                          })
                        }
                      />

                      {/* Email */}

                      <InputField
                        label="Email Address"
                        type="email"
                        value={form.email}
                        onChange={(v) =>
                          setForm({
                            ...form,
                            email: v,
                          })
                        }
                      />

                      {/* Phone */}

                      <InputField
                        label="Mobile Number"
                        type="tel"
                        value={form.phone}
                        onChange={(v) =>
                          setForm({
                            ...form,
                            phone: v,
                          })
                        }
                      />

                      {/* Enquiry Only */}

                      {!isFloorPlan && (

                        <>

                          <InputField
                            label="Interested In"
                            value={form.residence}
                            onChange={(v) =>
                              setForm({
                                ...form,
                                residence: v,
                              })
                            }
                          />

                          <InputField
                            label="Preferred Visit Date"
                            type="date"
                            value={form.date}
                            onChange={(v) =>
                              setForm({
                                ...form,
                                date: v,
                              })
                            }
                          />

                          <div>

                            <label className="mb-3 block text-xs uppercase tracking-[0.35em] text-neutral-500">

                              Message

                            </label>

                            <textarea
                              rows={4}
                              value={form.message}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  message: e.target.value,
                                })
                              }
                              className="
                                w-full
                                resize-none
                                border-0
                                border-b
                                border-neutral-300
                                bg-transparent
                                pb-3
                                text-lg
                                outline-none
                                transition-all
                                duration-300
                                focus:border-[#B89B5E]
                              "
                            />

                          </div>

                        </>

                      )}

                      {/* Privacy */}

                      <label className="flex items-start gap-4">

                        <input
                          type="checkbox"
                          checked={form.privacy}
                          required
                          onChange={(e) =>
                            setForm({
                              ...form,
                              privacy: e.target.checked,
                            })
                          }
                          className="mt-1 accent-[#B89B5E]"
                        />

                        <span className="text-sm leading-7 text-neutral-500">

                          I agree to receive updates via
                          Call, SMS, WhatsApp and Email.

                        </span>

                      </label>

                                            {/* Submit */}

                      <button
                        type="submit"
                        disabled={loading}
                        className="
                          group
                          mt-4
                          flex
                          w-full
                          items-center
                          justify-center
                          gap-3
                          rounded-full
                          bg-[#B89B5E]
                          px-8
                          py-5
                          text-sm
                          font-semibold
                          uppercase
                          tracking-[0.35em]
                          text-white
                          transition-all
                          duration-300
                          hover:scale-[1.02]
                          hover:bg-[#A88949]
                          hover:shadow-[0_25px_80px_rgba(184,155,94,.35)]
                          disabled:opacity-70
                        "
                      >

                        {loading ? (

                          <>

                            <Loader2
                              size={18}
                              className="animate-spin"
                            />

                            Preparing...

                          </>

                        ) : (

                          <>

                            {isFloorPlan ? (

                              <>
                                Download Floor Plan
                                <Download size={18} />
                              </>

                            ) : (

                              <>
                                Book Private Tour

                                <motion.span
                                  animate={{
                                    x: [0, 6, 0],
                                  }}
                                  transition={{
                                    repeat: Infinity,
                                    duration: 1.4,
                                  }}
                                >
                                  <ArrowRight size={18} />
                                </motion.span>
                              </>

                            )}

                          </>

                        )}

                      </button>

                    </form>

                  )}

                </div>

              </div>

            </div>

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>

  );
}

/* =======================================================
      REUSABLE INPUT COMPONENT
======================================================= */

type InputProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
};

function InputField({
  label,
  value,
  onChange,
  type = "text",
}: InputProps) {
  return (
    <div>

      <label className="mb-3 block text-xs uppercase tracking-[0.35em] text-neutral-500">

        {label}

      </label>

      <input
        type={type}
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="
          w-full
          border-0
          border-b
          border-neutral-300
          bg-transparent
          pb-3
          text-lg
          text-neutral-900
          outline-none
          transition-all
          duration-300
          focus:border-[#B89B5E]
        "
      />

    </div>
  );
}