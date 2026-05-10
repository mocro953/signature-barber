"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { timeSlots } from "@/lib/site-data";

type CalendarPickerProps = {
  selectedDate: string;
  selectedTime: string;
  reservedSlots: Record<string, string[]>;
  onDateSelect: (date: string) => void;
  onTimeSelect: (time: string) => void;
};

function atNoon(date: Date) {
  const clone = new Date(date);
  clone.setHours(12, 0, 0, 0);

  return clone;
}

function startOfMonth(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), 1, 12);
}

function addMonths(date: Date, months: number) {
  return new Date(date.getFullYear(), date.getMonth() + months, 1, 12);
}

function toIsoDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function fromIsoDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);

  return new Date(year, month - 1, day, 12);
}

function formatMonth(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatSelectedDate(value: string) {
  const date = fromIsoDate(value);

  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function isSameMonth(left: Date, right: Date) {
  return (
    left.getFullYear() === right.getFullYear() &&
    left.getMonth() === right.getMonth()
  );
}

export function CalendarPicker({
  selectedDate,
  selectedTime,
  reservedSlots,
  onDateSelect,
  onTimeSelect,
}: CalendarPickerProps) {
  const today = useMemo(() => atNoon(new Date()), []);
  const maxDate = useMemo(() => {
    const date = atNoon(new Date());
    date.setMonth(date.getMonth() + 12);

    return date;
  }, []);
  const todayIso = toIsoDate(today);
  const maxIso = toIsoDate(maxDate);
  const minMonth = startOfMonth(today);
  const maxMonth = startOfMonth(maxDate);
  const [displayMonth, setDisplayMonth] = useState(() => minMonth);

  const calendarDays = useMemo(() => {
    const firstDay = startOfMonth(displayMonth);
    const daysInMonth = new Date(
      displayMonth.getFullYear(),
      displayMonth.getMonth() + 1,
      0,
      12,
    ).getDate();
    const leadingEmptyCells = (firstDay.getDay() + 6) % 7;
    const blanks = Array.from({ length: leadingEmptyCells }, () => null);
    const dates = Array.from({ length: daysInMonth }, (_, index) => {
      const date = new Date(
        displayMonth.getFullYear(),
        displayMonth.getMonth(),
        index + 1,
        12,
      );
      const iso = toIsoDate(date);

      return {
        iso,
        day: String(index + 1).padStart(2, "0"),
        isToday: iso === todayIso,
        isPast: iso < todayIso,
        isBeyondLimit: iso > maxIso,
        reservedCount: reservedSlots[iso]?.length ?? 0,
      };
    });

    return [...blanks, ...dates];
  }, [displayMonth, maxIso, reservedSlots, todayIso]);

  const reservedForDate = selectedDate ? reservedSlots[selectedDate] ?? [] : [];
  const previousDisabled = isSameMonth(displayMonth, minMonth);
  const nextDisabled = isSameMonth(displayMonth, maxMonth);

  function changeMonth(direction: -1 | 1) {
    setDisplayMonth((current) => {
      const next = addMonths(current, direction);

      if (next < minMonth) {
        return minMonth;
      }

      if (next > maxMonth) {
        return maxMonth;
      }

      return next;
    });
  }

  return (
    <div className="booking-step-panel grid gap-5 lg:grid-cols-[1.03fr_0.97fr]">
      <div className="calendar-panel rounded-[8px] border border-white/[0.1] bg-[#0b0b0a]/86 p-4 sm:p-5">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-sm font-semibold text-[#f05a28]">
              Calendrier
            </p>
            <h3 className="mt-1 text-2xl font-semibold capitalize text-[#fff8ef]">
              {formatMonth(displayMonth)}
            </h3>
          </div>
          <div className="pulse-mark hidden h-12 w-12 items-center justify-center rounded-[8px] border border-[#f05a28]/35 bg-[#f05a28]/10 sm:flex">
            <Image
              src="/logo-signature-icon.png"
              alt=""
              width={28}
              height={30}
              className="icon-lift h-8 w-auto"
            />
          </div>
        </div>

        <div className="mb-4 grid grid-cols-[48px_1fr_48px] items-center gap-2">
          <button
            type="button"
            disabled={previousDisabled}
            aria-label="Mois précédent"
            className="h-11 rounded-[8px] border border-white/[0.1] bg-white/[0.04] text-xl text-[#f4eee6] transition duration-300 hover:border-[#f05a28]/60 hover:bg-[#f05a28]/12 disabled:cursor-not-allowed disabled:opacity-35"
            onClick={() => changeMonth(-1)}
          >
            ‹
          </button>
          <div className="rounded-[8px] border border-white/[0.08] bg-white/[0.035] px-3 py-3 text-center text-xs text-[#9f958b] sm:text-sm">
            Réservable jusqu’au {formatSelectedDate(maxIso)}
          </div>
          <button
            type="button"
            disabled={nextDisabled}
            aria-label="Mois suivant"
            className="h-11 rounded-[8px] border border-white/[0.1] bg-white/[0.04] text-xl text-[#f4eee6] transition duration-300 hover:border-[#f05a28]/60 hover:bg-[#f05a28]/12 disabled:cursor-not-allowed disabled:opacity-35"
            onClick={() => changeMonth(1)}
          >
            ›
          </button>
        </div>

        <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[11px] font-semibold uppercase text-[#746b63] sm:gap-2">
          {["L", "M", "M", "J", "V", "S", "D"].map((day, index) => (
            <span key={`${day}-${index}`}>{day}</span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1 sm:gap-2">
          {calendarDays.map((day, index) => {
            if (!day) {
              return <span key={`blank-${index}`} className="min-h-12" />;
            }

            const isSelected = day.iso === selectedDate;
            const isDisabled = day.isPast || day.isBeyondLimit;

            return (
              <button
                type="button"
                key={day.iso}
                disabled={isDisabled}
                aria-pressed={isSelected}
                className={`calendar-day min-h-12 rounded-[8px] border p-1.5 text-left transition duration-300 sm:min-h-[70px] sm:p-3 ${
                  isSelected
                    ? "selected-pop border-[#f05a28] bg-[#f05a28] text-[#130806] shadow-[0_16px_44px_rgba(240,90,40,0.24)]"
                    : isDisabled
                      ? "cursor-not-allowed border-white/[0.04] bg-white/[0.015] text-[#4f4842]"
                      : "border-white/[0.1] bg-white/[0.035] text-[#f4eee6] hover:-translate-y-0.5 hover:border-[#f05a28]/55 hover:bg-white/[0.07]"
                }`}
                onClick={() => onDateSelect(day.iso)}
              >
                <span className="block text-base font-semibold sm:text-2xl">
                  {day.day}
                </span>
                <span
                  className={`mt-1 hidden text-[11px] sm:block ${
                    isSelected ? "text-[#351109]" : "text-[#8f857c]"
                  }`}
                >
                  {day.isToday ? "Aujourd’hui" : day.reservedCount > 0 ? "Pris" : ""}
                </span>
                {day.reservedCount > 0 && !isDisabled ? (
                  <span
                    className={`mt-2 block h-1 w-6 rounded-[8px] ${
                      isSelected ? "bg-[#351109]" : "bg-[#f05a28]/60"
                    }`}
                  />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="slot-panel rounded-[8px] border border-white/[0.1] bg-[#0b0b0a]/86 p-4 sm:p-5">
        <div className="mb-4">
          <p className="eyebrow text-sm font-semibold text-[#f05a28]">
            Créneaux
          </p>
          <h3 className="mt-1 text-2xl font-semibold capitalize text-[#fff8ef]">
            {selectedDate
              ? formatSelectedDate(selectedDate)
              : "Choisissez une date"}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[#9f958b]">
            Les disponibilités sont simulées localement par date, prêtes pour un
            branchement Supabase.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {timeSlots.map((slot) => {
            const isReserved = reservedForDate.includes(slot);
            const isSelected = selectedTime === slot;
            const isDisabled = !selectedDate || isReserved;

            return (
              <button
                type="button"
                key={slot}
                disabled={isDisabled}
                aria-pressed={isSelected}
                className={`h-12 rounded-[8px] border text-sm font-semibold transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f05a28] ${
                  isSelected
                    ? "selected-pop border-[#f05a28] bg-[#f05a28] text-[#130806] shadow-[0_14px_36px_rgba(240,90,40,0.22)]"
                    : isDisabled
                      ? "cursor-not-allowed border-white/[0.06] bg-white/[0.025] text-[#5f5751]"
                      : "border-white/[0.1] bg-white/[0.04] text-[#f4eee6] hover:-translate-y-0.5 hover:border-[#f05a28]/60 hover:bg-[#f05a28]/12"
                }`}
                onClick={() => onTimeSelect(slot)}
              >
                {slot}
              </button>
            );
          })}
        </div>

        <div className="mt-5 grid gap-2 rounded-[8px] border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-sm text-[#b7ada2] sm:grid-cols-2">
          <span className="flex items-center justify-between gap-3">
            Sélectionné
            <span className="h-2 w-8 rounded-[8px] bg-[#f05a28]" />
          </span>
          <span className="flex items-center justify-between gap-3">
            Indisponible
            <span className="h-2 w-8 rounded-[8px] bg-white/[0.12]" />
          </span>
        </div>
      </div>
    </div>
  );
}
