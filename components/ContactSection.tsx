"use client";

import { useState } from "react";
import { brand, socialLinks } from "@/lib/site-data";

const channels = [
  {
    label: "Téléphone",
    value: brand.phone,
    detail: "Appel ou SMS",
    href: brand.phoneHref,
  },
];

export function ContactSection() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    setSent(true);
  }

  return (
    <section
      id="contact"
      className="section-reveal relative overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="eyebrow mb-3 text-sm font-semibold text-[#f05a28]">
              Contact
            </p>
            <h2 className="text-3xl font-semibold leading-[1.08] text-[#fff8ef] sm:text-5xl">
              Un studio privé, une prise de contact directe.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#b7ada2]">
              Pour une précision avant réservation, un changement de style ou
              une demande particulière, laisse un message clair et concis.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {channels.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  className="card-sheen group rounded-[8px] border border-white/[0.1] bg-white/[0.035] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#f05a28]/55 hover:bg-white/[0.06]"
                >
                  <span className="text-sm text-[#9f958b]">
                    {channel.label}
                  </span>
                  <span className="mt-2 block text-lg font-semibold text-[#fff8ef]">
                    {channel.value}
                  </span>
                  <span className="mt-1 block text-sm text-[#b7ada2]">
                    {channel.detail}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  className="card-sheen group rounded-[8px] border border-white/[0.1] bg-[#0d0d0c]/72 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#f05a28]/55 hover:bg-[#f05a28]/10"
                >
                  <span className="text-sm text-[#9f958b]">{social.label}</span>
                  <span className="mt-2 block text-base font-semibold text-[#fff8ef]">
                    {social.displayName}
                  </span>
                  <span className="mt-1 block text-sm text-[#f05a28]">
                    {social.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <form
            className="premium-border contact-panel rounded-[8px] p-4 sm:p-6"
            onSubmit={handleSubmit}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-2 text-sm font-semibold text-[#f4eee6]">
                Nom
                <input
                  required
                  className="h-[52px] rounded-[8px] border border-white/[0.12] bg-white/[0.045] px-4 text-[#fff8ef] outline-none transition duration-300 placeholder:text-[#6d645d] focus:border-[#f05a28] focus:bg-white/[0.065]"
                  placeholder="Votre nom"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#f4eee6]">
                Téléphone
                <input
                  required
                  className="h-[52px] rounded-[8px] border border-white/[0.12] bg-white/[0.045] px-4 text-[#fff8ef] outline-none transition duration-300 placeholder:text-[#6d645d] focus:border-[#f05a28] focus:bg-white/[0.065]"
                  placeholder="06 00 00 00 00"
                  inputMode="tel"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#f4eee6] sm:col-span-2">
                E-mail
                <input
                  type="text"
                  inputMode="email"
                  pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                  className="h-[52px] rounded-[8px] border border-white/[0.12] bg-white/[0.045] px-4 text-[#fff8ef] outline-none transition duration-300 placeholder:text-[#6d645d] focus:border-[#f05a28] focus:bg-white/[0.065]"
                  placeholder="vous@email.fr"
                />
              </label>
              <label className="grid gap-2 text-sm font-semibold text-[#f4eee6] sm:col-span-2">
                Message
                <textarea
                  required
                  className="min-h-36 resize-none rounded-[8px] border border-white/[0.12] bg-white/[0.045] px-4 py-3 text-[#fff8ef] outline-none transition duration-300 placeholder:text-[#6d645d] focus:border-[#f05a28] focus:bg-white/[0.065]"
                  placeholder="Votre demande"
                />
              </label>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p
                className={`text-sm ${
                  sent ? "text-[#f05a28]" : "text-[#8f857c]"
                }`}
                aria-live="polite"
              >
                {sent
                  ? "Message prêt à être traité."
                  : "Réponse dès que possible."}
              </p>
              <button
                type="submit"
                className="premium-button h-12 rounded-[8px] bg-[#f05a28] px-6 text-sm font-semibold text-[#130806] transition duration-300 hover:-translate-y-0.5 hover:bg-[#ff6a36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4eee6]"
              >
                Envoyer
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
