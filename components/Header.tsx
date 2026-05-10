"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Accueil", href: "#accueil" },
  { label: "Prestations", href: "#prestations" },
  { label: "Rendez-vous", href: "#reservation" },
  { label: "Contact", href: "#contact" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled || isOpen
          ? "border-b border-white/[0.08] bg-[#050505]/82 shadow-[0_18px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="section-shell flex h-20 items-center justify-between">
        <a
          href="#accueil"
          className="group flex items-center gap-3"
          aria-label="Retour a l'accueil Signature Barber"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/[0.1] bg-white/[0.035] transition duration-300 group-hover:border-[#f05a28]/60 group-hover:bg-[#f05a28]/10">
            <Image
              src="/logo-signature-icon.png"
              alt=""
              width={25}
              height={27}
              className="icon-lift h-7 w-auto"
              loading="eager"
            />
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-sm font-semibold text-[#f4eee6]">
              SIGNATURE BARBER
            </span>
            <span className="mt-1 text-xs text-[#b7ada2]">Studio privé</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 rounded-[8px] border border-white/[0.08] bg-white/[0.035] p-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-[7px] px-4 py-2 text-sm font-medium text-[#d8d0c7] transition duration-300 hover:bg-white/[0.07] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f05a28]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#reservation"
          className="premium-button hidden h-11 items-center justify-center rounded-[8px] bg-[#f05a28] px-5 text-sm font-semibold text-[#140806] shadow-[0_14px_40px_rgba(240,90,40,0.24)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ff6a36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4eee6] md:inline-flex"
        >
          Réserver
        </a>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/[0.1] bg-white/[0.04] text-[#f4eee6] transition duration-300 hover:border-[#f05a28]/60 hover:bg-[#f05a28]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f05a28] md:hidden"
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((value) => !value)}
        >
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition duration-300 ${
                isOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-px w-5 bg-current transition duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-current transition duration-300 ${
                isOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <div
        className={`absolute inset-x-0 top-full md:hidden ${
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        } transition duration-300`}
      >
        <div className="section-shell pb-4">
          <nav className="premium-border grid gap-2 rounded-[8px] p-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-[7px] px-4 py-4 text-base font-semibold text-[#f4eee6] transition duration-300 hover:bg-white/[0.06] hover:text-[#f05a28]"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
