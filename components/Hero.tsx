import Image from "next/image";
import { brand } from "@/lib/site-data";

export function Hero() {
  return (
    <section
      id="accueil"
      className="hero-cinema relative overflow-hidden border-b border-white/[0.08] pt-[88px] pb-6 sm:pt-24 lg:pt-[104px]"
    >
      <div className="section-shell relative z-10 flex flex-col items-center text-center">
        <div className="reveal-up mb-5 flex items-center gap-3 rounded-[8px] border border-white/[0.1] bg-white/[0.035] px-3 py-2 text-sm text-[#d7cec4] shadow-[0_20px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl">
          <Image
            src="/logo-signature-icon.png"
            alt=""
            width={20}
            height={22}
            className="icon-lift h-5 w-auto"
            loading="eager"
          />
          <span>Studio privé à {brand.city}</span>
        </div>

        <Image
          src="/logo-signature-full.png"
          alt="SIGNATURE BARBER"
          width={846}
          height={366}
          loading="eager"
          className="hero-logo-motion logo-lift reveal-up reveal-delay-1 h-auto w-[min(72vw,340px)]"
        />

        <div className="reveal-up reveal-delay-2 mt-4 max-w-3xl">
          <h1 className="text-4xl font-semibold leading-[1.04] text-[#fff8ef] sm:text-5xl">
            SIGNATURE BARBER
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-[#d8d0c7] sm:text-xl">
            Studio barber privé à Trélissac. Coupe, barbe et transformation
            capillaire sur rendez-vous.
          </p>
        </div>

        <div className="reveal-up reveal-delay-3 mt-5 flex w-full max-w-xl flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href="#reservation"
            className="premium-button flex h-[52px] items-center justify-center rounded-[8px] bg-[#f05a28] px-6 text-base font-semibold text-[#130806] shadow-[0_18px_55px_rgba(240,90,40,0.25)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ff6a36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4eee6]"
          >
            Prendre rendez-vous
          </a>
          <a
            href="#prestations"
            className="flex h-[52px] items-center justify-center rounded-[8px] border border-white/[0.14] bg-white/[0.04] px-6 text-base font-semibold text-[#f4eee6] transition duration-300 hover:-translate-y-0.5 hover:border-[#f05a28]/55 hover:bg-white/[0.075] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f05a28]"
          >
            Voir les prestations
          </a>
        </div>

        <div className="reveal-up reveal-delay-3 mt-5 grid w-full max-w-2xl grid-cols-3 overflow-hidden rounded-[8px] border border-white/[0.1] bg-white/[0.03] text-left backdrop-blur-xl">
          {[
            ["Privé", "Sur rendez-vous"],
            ["Précis", "Coupe & barbe"],
            ["Premium", "Studio confidentiel"],
          ].map(([label, value]) => (
            <div key={label} className="border-r border-white/[0.08] p-3 last:border-r-0 sm:p-4">
              <p className="text-xs font-semibold text-[#f05a28]">{label}</p>
              <p className="mt-1 text-xs leading-5 text-[#d8d0c7] sm:text-sm">
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
