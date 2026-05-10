"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CalendarPicker } from "@/components/CalendarPicker";
import {
  brand,
  formatPrice,
  services,
  type BookingRequest,
  type CustomerDetails,
  type ServiceId,
} from "@/lib/site-data";

const steps = [
  { id: 1, label: "Service" },
  { id: 2, label: "Créneau" },
  { id: 3, label: "Client" },
] as const;

type StepId = (typeof steps)[number]["id"];

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function isoFromOffset(offset: number) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);

  return toIsoDate(date);
}

function formatDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day, 12);

  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

function createReservedSlots() {
  return {
    [isoFromOffset(1)]: ["10:30", "15:00"],
    [isoFromOffset(2)]: ["11:00", "17:30"],
    [isoFromOffset(4)]: ["14:30", "18:00"],
    [isoFromOffset(6)]: ["10:00", "16:30"],
  };
}

function isServiceId(value: string): value is ServiceId {
  return services.some((service) => service.id === value);
}

const emptyCustomer: CustomerDetails = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

export function BookingFlow() {
  const flowRef = useRef<HTMLDivElement>(null);
  const pendingStepScroll = useRef(false);
  const [currentStep, setCurrentStep] = useState<StepId>(1);
  const [selectedServiceId, setSelectedServiceId] =
    useState<ServiceId | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [customer, setCustomer] = useState<CustomerDetails>(emptyCustomer);
  const [feedback, setFeedback] = useState("");
  const [reservedSlots, setReservedSlots] = useState<Record<string, string[]>>(
    () => createReservedSlots(),
  );
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRequest | null>(null);

  const selectedService = useMemo(
    () =>
      selectedServiceId
        ? services.find((service) => service.id === selectedServiceId)
        : undefined,
    [selectedServiceId],
  );

  const hasService = Boolean(selectedService);
  const hasDateTime = Boolean(selectedDate && selectedTime);
  const hasCustomerDetails = Boolean(
    customer.name.trim() && customer.phone.trim() && customer.email.trim(),
  );
  const canConfirm = Boolean(selectedService && hasDateTime && hasCustomerDetails);

  const scrollFlowToTop = useCallback(() => {
    const target = flowRef.current;

    if (!target) {
      return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({
      behavior: "smooth",
      top: Math.max(top, 0),
    });
  }, []);

  const goToStep = useCallback((step: StepId) => {
    pendingStepScroll.current = true;
    setCurrentStep(step);
  }, []);

  useEffect(() => {
    if (!pendingStepScroll.current) {
      return;
    }

    pendingStepScroll.current = false;
    const timer = window.setTimeout(() => {
      scrollFlowToTop();
    }, 40);

    return () => window.clearTimeout(timer);
  }, [currentStep, scrollFlowToTop]);

  useEffect(() => {
    if (!confirmedBooking) {
      return;
    }

    const timer = window.setTimeout(() => {
      scrollFlowToTop();
    }, 40);

    return () => window.clearTimeout(timer);
  }, [confirmedBooking, scrollFlowToTop]);

  useEffect(() => {
    const onServiceSelect = (event: Event) => {
      const serviceId = (event as CustomEvent<ServiceId>).detail;

      if (isServiceId(serviceId)) {
        setSelectedServiceId(serviceId);
        setFeedback("");
        goToStep(2);
        setConfirmedBooking(null);
      }
    };

    window.addEventListener("signature:select-service", onServiceSelect);

    return () =>
      window.removeEventListener("signature:select-service", onServiceSelect);
  }, [goToStep]);

  function showFeedback(message: string) {
    setFeedback(message);
    window.setTimeout(() => {
      scrollFlowToTop();
    }, 40);
  }

  function requestStep(step: StepId) {
    if (step === 2 && !hasService) {
      showFeedback("Sélectionnez d’abord une prestation pour continuer.");
      return;
    }

    if (step === 3) {
      if (!hasService) {
        showFeedback("Sélectionnez d’abord une prestation pour continuer.");
        return;
      }

      if (!hasDateTime) {
        showFeedback(
          "Choisissez une date et un créneau avant de passer à l’étape suivante.",
        );
        return;
      }
    }

    setFeedback("");
    goToStep(step);
  }

  function continueFromService() {
    if (!hasService) {
      showFeedback("Sélectionnez d’abord une prestation pour continuer.");
      return;
    }

    requestStep(2);
  }

  function continueFromCalendar() {
    if (!hasDateTime) {
      showFeedback(
        "Choisissez une date et un créneau avant de passer à l’étape suivante.",
      );
      return;
    }

    requestStep(3);
  }

  function handleServiceSelect(serviceId: ServiceId) {
    setSelectedServiceId(serviceId);
    setFeedback("");
    setConfirmedBooking(null);
  }

  function handleDateSelect(date: string) {
    setSelectedDate(date);
    setSelectedTime("");
    setFeedback("");
    setConfirmedBooking(null);
  }

  function handleCustomerChange(field: keyof CustomerDetails, value: string) {
    setFeedback("");
    setCustomer((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!selectedService || !hasDateTime) {
      showFeedback(
        "Choisissez une date et un créneau avant de passer à l’étape suivante.",
      );
      return;
    }

    if (!hasCustomerDetails) {
      showFeedback(
        "Veuillez compléter vos informations avant de confirmer le rendez-vous.",
      );
      return;
    }

    const booking: BookingRequest = {
      serviceId: selectedService.id,
      date: selectedDate,
      time: selectedTime,
      customer,
      source: "website",
      status: "pending",
    };

    setReservedSlots((current) => {
      const currentSlots = current[selectedDate] ?? [];

      return {
        ...current,
        [selectedDate]: Array.from(new Set([...currentSlots, selectedTime])),
      };
    });
    setConfirmedBooking(booking);
    setFeedback("");
    goToStep(3);
  }

  function resetBooking() {
    setSelectedServiceId(null);
    setSelectedDate("");
    setSelectedTime("");
    setCustomer(emptyCustomer);
    setFeedback("");
    setConfirmedBooking(null);
    goToStep(1);
  }

  return (
    <section className="section-reveal relative overflow-hidden border-y border-white/[0.08] bg-[#080807]/78 py-16 sm:py-20 lg:py-24">
      <div className="section-shell">
        <div className="mb-8 flex flex-col gap-5 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold text-[#f05a28]">
              Rendez-vous
            </p>
            <h2 className="text-3xl font-semibold leading-[1.08] text-[#fff8ef] sm:text-5xl">
              Réserver un passage privé, simplement.
            </h2>
          </div>
          <div className="rounded-[8px] border border-white/[0.1] bg-white/[0.035] px-4 py-3 text-sm text-[#b7ada2]">
            Confirmation par téléphone ou message si besoin.
          </div>
        </div>

        <div
          id="reservation"
          ref={flowRef}
          className="premium-border booking-shell scroll-mt-24 rounded-[8px] p-4 sm:p-5 lg:p-6"
        >
          <div className="mb-6 grid gap-2 sm:grid-cols-3">
            {steps.map((step) => {
              const isActive = currentStep === step.id;
              const isLocked =
                (step.id === 2 && !hasService) ||
                (step.id === 3 && !hasDateTime);
              const isComplete =
                (step.id === 1 && hasService) ||
                (step.id === 2 && hasDateTime) ||
                Boolean(step.id === 3 && confirmedBooking);

              return (
                <button
                  type="button"
                  key={step.id}
                  data-locked={isLocked ? "true" : undefined}
                  aria-current={isActive ? "step" : undefined}
                  className={`group flex min-h-16 items-center justify-between rounded-[8px] border px-4 text-left transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f05a28] ${
                    isActive
                      ? "border-[#f05a28] bg-[#f05a28]/14 text-[#fff8ef] shadow-[0_16px_44px_rgba(240,90,40,0.12)]"
                      : isComplete
                        ? "border-[#f05a28]/45 bg-[#f05a28]/8 text-[#f4eee6] hover:border-[#f05a28]/60 hover:bg-[#f05a28]/12"
                        : isLocked
                          ? "cursor-not-allowed border-white/[0.06] bg-white/[0.025] text-[#6d645d]"
                          : "border-white/[0.09] bg-white/[0.03] text-[#9f958b] hover:border-[#f05a28]/45 hover:bg-white/[0.055]"
                  }`}
                  onClick={() => requestStep(step.id)}
                >
                  <span>
                    <span className="block text-sm font-semibold">
                      0{step.id}
                    </span>
                    <span className="mt-1 block text-xs text-[#8f857c]">
                      {isComplete ? "Validé" : isLocked ? "Verrouillé" : "À remplir"}
                    </span>
                  </span>
                  <span className="text-sm font-semibold">{step.label}</span>
                </button>
              );
            })}
          </div>

          {feedback ? (
            <div
              className="mb-6 rounded-[8px] border border-[#f05a28]/28 bg-[#f05a28]/10 px-4 py-3 text-sm leading-6 text-[#f4c7b8] shadow-[0_14px_42px_rgba(240,90,40,0.08)]"
              aria-live="polite"
            >
              {feedback}
            </div>
          ) : null}

          {confirmedBooking ? (
            <SuccessPanel booking={confirmedBooking} onReset={resetBooking} />
          ) : null}

          {!confirmedBooking && currentStep === 1 ? (
            <div className="booking-step-panel grid gap-4 lg:grid-cols-4">
              {services.map((service) => {
                const isSelected = selectedServiceId === service.id;

                return (
                  <button
                    type="button"
                    key={service.id}
                    aria-pressed={isSelected}
                    className={`card-sheen min-h-[220px] rounded-[8px] border p-5 text-left transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f05a28] ${
                      isSelected
                        ? "selected-pop border-[#f05a28] bg-[#f05a28]/13 shadow-[0_0_0_1px_rgba(240,90,40,0.2),0_24px_70px_rgba(240,90,40,0.12)]"
                        : "border-white/[0.1] bg-white/[0.035] hover:-translate-y-0.5 hover:border-[#f05a28]/50 hover:bg-white/[0.06]"
                    }`}
                    onClick={() => handleServiceSelect(service.id)}
                  >
                    <span className="mb-6 flex h-11 w-11 items-center justify-center rounded-[8px] border border-white/[0.1] bg-white/[0.04]">
                      <Image
                        src="/logo-signature-icon.png"
                        alt=""
                        width={24}
                        height={26}
                        className="icon-lift h-7 w-auto"
                      />
                    </span>
                    <span className="block text-xl font-semibold text-[#fff8ef]">
                      {service.name}
                    </span>
                    <span className="mt-3 block text-sm leading-6 text-[#b7ada2]">
                      {service.description}
                    </span>
                    <span className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
                      <span className="text-2xl font-semibold text-[#fff8ef]">
                        {formatPrice(service.price)}
                      </span>
                      <span className="text-sm text-[#9f958b]">
                        {service.duration}
                      </span>
                    </span>
                  </button>
                );
              })}

              <div className="flex flex-col gap-3 lg:col-span-4 lg:flex-row lg:justify-end">
                <button
                  type="button"
                  data-locked={!hasService ? "true" : undefined}
                  className={`premium-button flex h-[52px] items-center justify-center rounded-[8px] px-6 text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4eee6] ${
                    hasService
                      ? "bg-[#f05a28] text-[#130806] hover:-translate-y-0.5 hover:bg-[#ff6a36]"
                      : "bg-white/[0.08] text-[#6c625a]"
                  }`}
                  onClick={continueFromService}
                >
                  Continuer
                </button>
              </div>
            </div>
          ) : null}

          {!confirmedBooking && currentStep === 2 ? (
            <div>
              <CalendarPicker
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                reservedSlots={reservedSlots}
                onDateSelect={handleDateSelect}
                onTimeSelect={(time) => {
                  setSelectedTime(time);
                  setFeedback("");
                  setConfirmedBooking(null);
                }}
              />

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
                <button
                  type="button"
                  className="h-12 rounded-[8px] border border-white/[0.12] bg-white/[0.035] px-5 text-sm font-semibold text-[#f4eee6] transition duration-300 hover:border-[#f05a28]/55 hover:bg-white/[0.06]"
                  onClick={() => goToStep(1)}
                >
                  Retour
                </button>
                <button
                  type="button"
                  data-locked={!hasDateTime ? "true" : undefined}
                  className={`premium-button h-12 rounded-[8px] px-6 text-sm font-semibold transition duration-300 ${
                    hasDateTime
                      ? "bg-[#f05a28] text-[#130806] hover:-translate-y-0.5 hover:bg-[#ff6a36]"
                      : "bg-white/[0.08] text-[#6c625a]"
                  }`}
                  onClick={continueFromCalendar}
                >
                  Valider le créneau
                </button>
              </div>
            </div>
          ) : null}

          {!confirmedBooking && currentStep === 3 ? (
            <div className="grid gap-5 lg:grid-cols-[1fr_380px]">
              <form
                className="booking-step-panel rounded-[8px] border border-white/[0.1] bg-[#0b0b0a]/78 p-4 sm:p-5"
                onSubmit={handleSubmit}
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="grid gap-2 text-sm font-semibold text-[#f4eee6]">
                    Nom
                    <input
                      required
                      value={customer.name}
                      onChange={(event) =>
                        handleCustomerChange("name", event.target.value)
                      }
                      className="h-[52px] rounded-[8px] border border-white/[0.12] bg-white/[0.045] px-4 text-[#fff8ef] outline-none transition duration-300 placeholder:text-[#6d645d] focus:border-[#f05a28] focus:bg-white/[0.065]"
                      placeholder="Votre nom"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-[#f4eee6]">
                    Téléphone
                    <input
                      required
                      value={customer.phone}
                      onChange={(event) =>
                        handleCustomerChange("phone", event.target.value)
                      }
                      className="h-[52px] rounded-[8px] border border-white/[0.12] bg-white/[0.045] px-4 text-[#fff8ef] outline-none transition duration-300 placeholder:text-[#6d645d] focus:border-[#f05a28] focus:bg-white/[0.065]"
                      placeholder="06 00 00 00 00"
                      inputMode="tel"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-[#f4eee6] sm:col-span-2">
                    E-mail
                    <input
                      required
                      type="text"
                      inputMode="email"
                      pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
                      value={customer.email}
                      onChange={(event) =>
                        handleCustomerChange("email", event.target.value)
                      }
                      className="h-[52px] rounded-[8px] border border-white/[0.12] bg-white/[0.045] px-4 text-[#fff8ef] outline-none transition duration-300 placeholder:text-[#6d645d] focus:border-[#f05a28] focus:bg-white/[0.065]"
                      placeholder="vous@email.fr"
                    />
                  </label>
                  <label className="grid gap-2 text-sm font-semibold text-[#f4eee6] sm:col-span-2">
                    Message facultatif
                    <textarea
                      value={customer.message}
                      onChange={(event) =>
                        handleCustomerChange("message", event.target.value)
                      }
                      className="min-h-32 resize-none rounded-[8px] border border-white/[0.12] bg-white/[0.045] px-4 py-3 text-[#fff8ef] outline-none transition duration-300 placeholder:text-[#6d645d] focus:border-[#f05a28] focus:bg-white/[0.065]"
                      placeholder="Style souhaité, précision, contrainte horaire..."
                    />
                  </label>
                </div>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-between">
                  <button
                    type="button"
                    className="h-12 rounded-[8px] border border-white/[0.12] bg-white/[0.035] px-5 text-sm font-semibold text-[#f4eee6] transition duration-300 hover:border-[#f05a28]/55 hover:bg-white/[0.06]"
                    onClick={() => goToStep(2)}
                  >
                    Retour
                  </button>
                  <button
                    type="submit"
                    data-locked={!canConfirm ? "true" : undefined}
                    className={`premium-button h-12 rounded-[8px] px-6 text-sm font-semibold transition duration-300 ${
                      canConfirm
                        ? "bg-[#f05a28] text-[#130806] hover:-translate-y-0.5 hover:bg-[#ff6a36]"
                        : "bg-white/[0.08] text-[#6c625a]"
                    }`}
                  >
                    Confirmer le rendez-vous
                  </button>
                </div>
              </form>

              <BookingSummary
                serviceName={selectedService?.name ?? ""}
                price={selectedService?.price ?? 0}
                date={selectedDate}
                time={selectedTime}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function BookingSummary({
  serviceName,
  price,
  date,
  time,
}: {
  serviceName: string;
  price: number;
  date: string;
  time: string;
}) {
  return (
    <aside className="rounded-[8px] border border-[#f05a28]/24 bg-[#f05a28]/8 p-5">
      <p className="text-sm font-semibold text-[#f05a28]">Récapitulatif</p>
      <div className="mt-5 grid gap-4">
        <SummaryLine label="Service" value={serviceName || "A choisir"} />
        <SummaryLine label="Prix" value={price ? formatPrice(price) : "-"} />
        <SummaryLine label="Date" value={date ? formatDate(date) : "-"} />
        <SummaryLine label="Heure" value={time || "-"} />
      </div>
    </aside>
  );
}

function SummaryLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-[#9f958b]">{label}</span>
      <span className="max-w-[190px] text-right text-sm font-semibold capitalize text-[#fff8ef]">
        {value}
      </span>
    </div>
  );
}

function SuccessPanel({
  booking,
  onReset,
}: {
  booking: BookingRequest;
  onReset: () => void;
}) {
  const service = services.find((item) => item.id === booking.serviceId);

  return (
    <div className="booking-step-panel relative overflow-hidden rounded-[8px] border border-[#f05a28]/38 bg-[#120b08] p-6 sm:p-8">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f05a28] to-transparent" />
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="success-mark mb-6 flex h-16 w-16 items-center justify-center rounded-[8px] border border-[#f05a28]/40 bg-[#f05a28]/12">
            <Image
              src="/logo-signature-icon.png"
              alt=""
              width={34}
              height={37}
              className="icon-lift h-10 w-auto"
            />
          </div>
          <p className="text-sm font-semibold text-[#f05a28]">
            Rendez-vous confirmé
          </p>
          <h3 className="mt-3 text-3xl font-semibold leading-tight text-[#fff8ef]">
            Ton créneau est réservé pour {formatDate(booking.date)} à{" "}
            {booking.time}.
          </h3>
          <p className="mt-4 text-base leading-7 text-[#d8d0c7]">
            {brand.name} t’attend à Trélissac. En cas de changement, contacte le
            studio au {brand.phone}.
          </p>
        </div>

        <div className="min-w-64 rounded-[8px] border border-white/[0.1] bg-white/[0.045] p-5">
          <SummaryLine label="Service" value={service?.name ?? "-"} />
          <SummaryLine
            label="Prix"
            value={service ? formatPrice(service.price) : "-"}
          />
          <SummaryLine label="Client" value={booking.customer.name} />
          <a
            href={brand.phoneHref}
            className="mt-5 flex h-12 items-center justify-center rounded-[8px] bg-[#f05a28] px-5 text-sm font-semibold text-[#130806] transition duration-300 hover:bg-[#ff6a36]"
          >
            Appeler le studio
          </a>
          <button
            type="button"
            className="mt-3 h-12 w-full rounded-[8px] border border-white/[0.12] bg-white/[0.04] px-5 text-sm font-semibold text-[#f4eee6] transition duration-300 hover:border-[#f05a28]/55 hover:bg-white/[0.065]"
            onClick={onReset}
          >
            Nouveau rendez-vous
          </button>
        </div>
      </div>
    </div>
  );
}
