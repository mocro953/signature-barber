import Image from "next/image";
import { brand, legalNotice, socialLinks } from "@/lib/site-data";

export function Footer() {
  return (
    <footer
      id="mentions-legales"
      className="section-reveal border-t border-white/[0.08] bg-[#050505] py-10"
    >
      <div className="section-shell">
        <div className="premium-border rounded-[8px] p-5 sm:p-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-sm">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-[8px] border border-white/[0.1] bg-white/[0.035]">
                  <Image
                    src="/logo-signature-icon.png"
                    alt=""
                    width={25}
                    height={27}
                    className="icon-lift h-7 w-auto"
                  />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#fff8ef]">
                    {brand.name}
                  </p>
                  <p className="mt-1 text-sm text-[#8f857c]">
                    Coiffeur privé · {brand.city}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-[#b7ada2]">
                {legalNotice.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    className="rounded-[8px] border border-white/[0.1] bg-white/[0.035] px-3 py-2 text-xs font-semibold text-[#d8d0c7] transition duration-300 hover:border-[#f05a28]/60 hover:bg-[#f05a28]/10 hover:text-[#fff8ef]"
                  >
                    {social.label} · {social.handle}
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-4 text-sm sm:grid-cols-2 lg:max-w-2xl">
              <div>
                <p className="font-semibold text-[#fff8ef]">
                  {legalNotice.title}
                </p>
                <p className="mt-3 text-[#9f958b]">{legalNotice.business}</p>
                <p className="mt-1 text-[#9f958b]">{legalNotice.description}</p>
              </div>
              <div>
                <p className="font-semibold text-[#fff8ef]">
                  {legalNotice.ownerLabel}
                </p>
                <p className="mt-3 text-[#b7ada2]">{legalNotice.owner}</p>
                <p className="mt-4 font-semibold text-[#fff8ef]">
                  {legalNotice.addressLabel}
                </p>
                <p className="mt-1 text-[#b7ada2]">{legalNotice.address}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="font-semibold text-[#fff8ef]">
                  {legalNotice.statusLabel}
                </p>
                <p className="mt-3 max-w-2xl leading-6 text-[#b7ada2]">
                  {legalNotice.status}
                </p>
              </div>
              <div className="sm:col-span-2 flex flex-col gap-2 border-t border-white/[0.08] pt-4 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={brand.phoneHref}
                  className="font-semibold text-[#f05a28] transition duration-300 hover:text-[#ff7a4a]"
                >
                  {legalNotice.contact}
                </a>
                <p className="text-[#8f857c]">{legalNotice.tagline}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-white/[0.08] pt-5 text-xs text-[#7f766e] sm:flex sm:items-center sm:justify-between">
            <p>{legalNotice.copyright}</p>
            <p className="mt-2 sm:mt-0">{brand.tagline}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
