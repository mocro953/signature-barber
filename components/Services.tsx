"use client";

import Image from "next/image";
import { formatPrice, services, type ServiceId } from "@/lib/site-data";

function selectService(serviceId: ServiceId) {
  window.dispatchEvent(
    new CustomEvent<ServiceId>("signature:select-service", {
      detail: serviceId,
    }),
  );
  document.getElementById("reservation")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

export function Services() {
  return (
    <section
      id="prestations"
      className="section-reveal relative pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pt-10 lg:pb-24"
    >
      <div className="section-shell">
        <div className="mb-8 flex flex-col gap-5 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-sm font-semibold text-[#f05a28]">
              Prestations
            </p>
            <h2 className="text-3xl font-semibold leading-[1.08] text-[#fff8ef] sm:text-5xl">
              Des services nets, lisibles, sans superflu.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-[#b7ada2]">
            Un parcours volontairement court : choisir, bloquer un créneau,
            confirmer.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.id}
              className="stagger-card card-sheen group relative min-h-[292px] overflow-hidden rounded-[8px] border border-white/[0.1] bg-[#0d0d0c]/86 p-5 transition duration-500 hover:-translate-y-1 hover:border-[#f05a28]/60 hover:bg-[#141311]/92 hover:shadow-[0_28px_80px_rgba(0,0,0,0.38)]"
              style={{ animationDelay: `${index * 90}ms` }}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f05a28]/70 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-[8px] border border-white/[0.1] bg-white/[0.04] transition duration-500 group-hover:border-[#f05a28]/55 group-hover:bg-[#f05a28]/10">
                  <Image
                    src="/logo-signature-icon.png"
                    alt=""
                    width={26}
                    height={28}
                    className="icon-lift h-7 w-auto"
                  />
                </div>
                <span className="text-sm text-[#8f857c]">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-7">
                <h3 className="text-xl font-semibold text-[#fff8ef]">
                  {service.name}
                </h3>
                <p className="mt-3 min-h-[70px] text-sm leading-6 text-[#b7ada2]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-end justify-between gap-3 border-t border-white/[0.08] pt-5">
                <div>
                  <p className="text-3xl font-semibold text-[#fff8ef]">
                    {formatPrice(service.price)}
                  </p>
                  <p className="mt-1 text-sm text-[#8f857c]">
                    {service.duration} · {service.finish}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="mt-5 flex h-12 w-full items-center justify-center rounded-[8px] border border-white/[0.12] bg-white/[0.04] text-sm font-semibold text-[#f4eee6] transition duration-300 hover:border-[#f05a28]/70 hover:bg-[#f05a28] hover:text-[#130806] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f05a28]"
                onClick={() => selectService(service.id)}
              >
                Réserver
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
