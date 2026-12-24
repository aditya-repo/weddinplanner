"use client";

import { birthCities, findBirthCity } from "@/lib/kundli/cities";
import type { BirthInput } from "@/lib/kundli/match";

export type BirthForm = { name: string; date: string; time: string; unknownTime: boolean; place: string };
/** Error messages by the id of the field they belong to, e.g. "groom-date". */
export type BirthErrors = Record<string, string>;

export const EMPTY_BIRTH: BirthForm = { name: "", date: "", time: "", unknownTime: false, place: "" };
const FIRST_DATE = "1920-01-01";

const INPUT =
  "mt-1 block w-full min-w-0 rounded-md border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-800 focus:border-main-dark focus:outline-none focus:ring-1 focus:ring-main-dark disabled:bg-gray-100 disabled:text-gray-400";

function todayLocal() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function readBirthForm(id: string, f: BirthForm, timeRequired = false): { errors: BirthErrors; birth: BirthInput | null } {
  const errors: BirthErrors = {};
  const city = findBirthCity(f.place);
  if (!f.date) errors[`${id}-date`] = "Enter the date of birth.";
  else if (f.date < FIRST_DATE || f.date > todayLocal()) errors[`${id}-date`] = "Enter a date from 1920 up to today.";
  if (!f.unknownTime && !f.time) errors[`${id}-time`] = timeRequired ? "Enter the time of birth." : "Enter the time, or tick the box below.";
  if (!f.place.trim()) errors[`${id}-place`] = "Enter the place of birth.";
  else if (!city) errors[`${id}-place`] = "Pick a city from the list. If yours is missing, choose the nearest one.";
  if (!city || !f.date) return { errors, birth: null };
  return { errors, birth: { date: f.date, time: f.unknownTime ? null : f.time, city } };
}

/** The suggestions for every place field. Render it once per form. */
export function BirthCityList() {
  return (
    <datalist id="birth-cities">
      {birthCities.map((c) => (
        <option key={c.name} value={c.name} />
      ))}
    </datalist>
  );
}

export function BirthFields({
  id,
  title,
  showName,
  value,
  errors,
  onChange,
  timeRequired = false,
}: {
  id: string;
  title: string;
  showName: boolean;
  value: BirthForm;
  errors: BirthErrors;
  onChange: (change: Partial<BirthForm>) => void;
  /** Hides "I don't know the time" where a result is not possible without it. */
  timeRequired?: boolean;
}) {
  const field = (name: "date" | "time" | "place") => {
    const key = `${id}-${name}`;
    return {
      input: { id: key, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${key}-error` : undefined },
      error: errors[key] && (
        <p id={`${key}-error`} className="mt-1 text-sm text-main-darker">
          {errors[key]}
        </p>
      ),
    };
  };
  const date = field("date");
  const time = field("time");
  const place = field("place");

  return (
    <fieldset className="min-w-0 space-y-4">
      <legend className="mb-3 text-lg font-semibold text-main-dark">{title}</legend>
      {showName && (
        <div>
          <label htmlFor={`${id}-name`} className="text-sm font-medium text-gray-700">
            Name <span className="font-normal text-gray-500">(optional, for the PDF report)</span>
          </label>
          <input
            id={`${id}-name`}
            type="text"
            autoComplete="off"
            maxLength={60}
            value={value.name}
            onChange={(e) => onChange({ name: e.target.value })}
            className={INPUT}
          />
        </div>
      )}
      <div>
        <label htmlFor={`${id}-date`} className="text-sm font-medium text-gray-700">Date of birth</label>
        <input
          type="date"
          min={FIRST_DATE}
          value={value.date}
          onChange={(e) => onChange({ date: e.target.value })}
          className={INPUT}
          {...date.input}
        />
        {date.error}
      </div>
      <div>
        <label htmlFor={`${id}-time`} className="text-sm font-medium text-gray-700">Time of birth</label>
        <input
          type="time"
          value={value.unknownTime ? "" : value.time}
          disabled={value.unknownTime}
          onChange={(e) => onChange({ time: e.target.value })}
          className={INPUT}
          {...time.input}
        />
        {time.error}
        {!timeRequired && (
          <label className="mt-2 flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              checked={value.unknownTime}
              onChange={(e) => onChange({ unknownTime: e.target.checked })}
              className="h-4 w-4 accent-main-dark"
            />
            I don&apos;t know the time
          </label>
        )}
      </div>
      <div>
        <label htmlFor={`${id}-place`} className="text-sm font-medium text-gray-700">Place of birth</label>
        <input
          type="text"
          list="birth-cities"
          autoComplete="off"
          placeholder="Type a city, e.g. Patna"
          value={value.place}
          onChange={(e) => onChange({ place: e.target.value })}
          className={INPUT}
          {...place.input}
        />
        {place.error}
      </div>
    </fieldset>
  );
}
