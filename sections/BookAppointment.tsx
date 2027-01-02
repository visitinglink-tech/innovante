"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import { Encode_Sans } from "next/font/google";
import Magnetic from "../components/Magnetic";

const font = Encode_Sans({ subsets: ["latin"] });

const STORE = {
  brand: "Bringing statement to life",
  address: "No 9A, Basai Road, Gurugram - 122001",
  landmark: "Near Neelkanth Chowk",
  phone: "+918037996355",
  whatsapp: "919876543210",
  email: "info@innovante.example",
  opens: 10,
  closes: 20,
};

const REASONS = [
  "Product enquiry",
  "Design consultation",
  "Site visit",
  "Price quote",
];

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const ICONS = {
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2",
  home: "M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6",
  phone:
    "M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  whatsapp:
    "M3 21l1.7-5A9 9 0 1 1 8 19.3L3 21M9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1 0-3-2-3-3l1-1-1-2-1 2",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  directions: "M12 2l10 10-10 10L2 12zM9 15v-3h6M13 9l3 3-3 3",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5M16 3v5",
};

const CONTACTS = [
  { label: "Call now", icon: ICONS.phone, href: `tel:${STORE.phone}` },
  {
    label: "WhatsApp",
    icon: ICONS.whatsapp,
    href: `https://wa.me/${STORE.whatsapp}`,
    newTab: true,
  },
  { label: "Email us", icon: ICONS.mail, href: `mailto:${STORE.email}` },
];

const MAP_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(STORE.address)}`;

const EMPTY_FORM = {
  name: "",
  email: "",
  mobile: "",
  reason: "",
  date: "",
  message: "",
};

type FormValues = typeof EMPTY_FORM;
type FieldName = keyof FormValues;
type FormErrors = Partial<Record<FieldName, string>>;

const inputClass =
  "h-12 w-full rounded-md border border-transparent bg-white px-4 text-sm text-neutral-800 shadow-[0_1px_8px_rgba(0,0,0,0.05)] outline-none focus:border-[#162435] aria-[invalid=true]:border-[#162435]";

const roundButton =
  "h-11 rounded-full bg-white text-[#162435] transition-colors hover:bg-[#c49a5a] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const formatDate = (iso: string) => iso.split("-").reverse().join("/");
const formatHour = (h: number) => `${h % 12 || 12} ${h < 12 ? "AM" : "PM"}`;
const toIso = (year: number, month: number, day: number) =>
  new Date(Date.UTC(year, month, day)).toISOString().slice(0, 10);

async function submitAppointment(data: FormValues) {
  await sleep(900);
}

function validate({ name, email, mobile, date }: FormValues) {
  const errors: FormErrors = {};

  if (name.trim().length < 2) errors.name = "Please enter your name";
  if (email && !/^\S+@\S+\.\S+$/.test(email))
    errors.email = "That email doesn't look right";
  if (!/^[6-9]\d{9}$/.test(mobile))
    errors.mobile = "Enter a 10 digit mobile number";
  if (!date) errors.date = "Pick a date";

  return errors;
}

function Icon({ path }: { path: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={path} />
    </svg>
  );
}

function ErrorText({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <p role="alert" className="mt-0.5 text-xs text-[#162435]">
      {children}
    </p>
  );
}

function Field(props: {
  id: FieldName;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={props.id} className="sr-only">
        {props.label}
      </label>
      {props.children}
      <ErrorText>{props.error}</ErrorText>
    </div>
  );
}

type DatePickerProps = {
  value: string;
  min: string;
  invalid: boolean;
  onChange: (date: string) => void;
};

function DatePicker({ value, min, invalid, onChange }: DatePickerProps) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState({ year: 2000, month: 0 });
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const toggle = () => {
    const [year, month] = (value || min).split("-").map(Number);
    if (year) setView({ year, month: month - 1 });
    setOpen(!open);
  };

  const changeMonth = (step: number) => {
    const next = new Date(Date.UTC(view.year, view.month + step, 1));
    setView({ year: next.getUTCFullYear(), month: next.getUTCMonth() });
  };

  const pick = (date: string) => {
    onChange(date);
    setOpen(false);
    document.getElementById("date")?.focus();
  };

  const startOffset = new Date(Date.UTC(view.year, view.month, 1)).getUTCDay();
  const daysInMonth = new Date(
    Date.UTC(view.year, view.month + 1, 0),
  ).getUTCDate();
  const monthName = MONTHS[view.month];
  const arrowClass =
    "h-8 w-8 rounded-md text-xl hover:bg-[#162435]/10 hover:text-[#162435] disabled:opacity-30";

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        id="date"
        onClick={toggle}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`flex h-12 w-full items-center justify-between rounded-md border bg-white px-4 text-sm shadow-[0_1px_8px_rgba(0,0,0,0.05)] focus-visible:border-[#162435] ${invalid ? "border-[#162435]" : "border-transparent"} ${value ? "text-neutral-800" : "text-neutral-400"}`}
      >
        {value ? formatDate(value) : "Select date *"}
        <Icon path={ICONS.calendar} />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Choose a date"
          className="absolute top-full left-0 z-20 mt-2 w-72 rounded-md border border-neutral-200 bg-white p-3 text-neutral-700 shadow-xl"
        >
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              className={arrowClass}
              aria-label="Previous month"
              disabled={toIso(view.year, view.month, 1) <= min}
              onClick={() => changeMonth(-1)}
            >
              ‹
            </button>
            <p className="font-bold" aria-live="polite">
              {monthName} {view.year}
            </p>
            <button
              type="button"
              className={arrowClass}
              aria-label="Next month"
              onClick={() => changeMonth(1)}
            >
              ›
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-sm">
            {WEEKDAYS.map((weekday) => (
              <span key={weekday} className="text-xs text-neutral-400">
                {weekday}
              </span>
            ))}
            {Array.from({ length: startOffset }, (_, i) => (
              <span key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const dayNumber = i + 1;
              const date = toIso(view.year, view.month, dayNumber);
              const selected = date === value;

              return (
                <button
                  key={date}
                  type="button"
                  disabled={date < min}
                  aria-label={`${dayNumber} ${monthName} ${view.year}`}
                  aria-pressed={selected}
                  onClick={() => pick(date)}
                  className={`h-8 rounded-md disabled:pointer-events-none disabled:text-neutral-300 ${selected ? "bg-[#162435] text-white" : "hover:bg-[#162435]/10 hover:text-[#162435]"} ${date === min && !selected ? "border border-[#162435]" : ""}`}
                >
                  {dayNumber}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookAppointment() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [progress, setProgress] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [failed, setFailed] = useState(false);
  const [today, setToday] = useState("");
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  const sending = progress !== null;

  useEffect(() => {
    const now = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
    const hour = now.getUTCHours();
    const isSunday = now.getUTCDay() === 0;

    setToday(now.toISOString().slice(0, 10));
    setIsOpen(!isSunday && hour >= STORE.opens && hour < STORE.closes);
  }, []);

  const update = (field: FieldName, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const bind = (field: FieldName) => ({
    id: field,
    value: values[field],
    className: inputClass,
    "aria-invalid": !!errors[field],
    onChange: (e: { target: { value: string } }) =>
      update(field, e.target.value),
  });

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (sending) return;

    const newErrors = validate(values);
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setFailed(false);
    setProgress(0);

    const timer = setInterval(
      () => setProgress((p) => Math.min((p ?? 0) + 3, 90)),
      40,
    );

    try {
      await submitAppointment(values);
      clearInterval(timer);
      setProgress(100);
      await sleep(600);
      setSubmitted(true);
    } catch {
      clearInterval(timer);
      setFailed(true);
      setProgress(null);
    }
  }

  const reset = () => {
    setValues(EMPTY_FORM);
    setProgress(null);
    setSubmitted(false);
  };

  return (
    <section
      id="book-appointment"
      className={`${font.className} mx-auto w-[92%] py-6 md:w-[90%] xl:w-[80%]`}
    >
      <div className="grid gap-6 lg:min-h-[45vh] lg:grid-cols-[minmax(0,3fr)_minmax(0,2.2fr)]">
        <div className="flex flex-col justify-center rounded-md bg-[#f3f6f7] px-6 py-6 lg:px-8">
          <h3 className="text-center text-xl font-bold uppercase text-neutral-700">
            Book a free consultation
          </h3>
          <p className="mb-4 border-b border-neutral-300 pb-3 text-center text-sm text-neutral-600">
            Tell us what you're working on and we'll help you pick the right
            laminate
          </p>

          {submitted ? (
            <div
              role="status"
              className="rounded-md bg-green-700 p-6 text-center text-white"
            >
              <p className="text-xl font-bold">✓ Request sent!</p>
              <p className="mt-1 text-sm">
                Thanks {values.name}, we've noted your visit for{" "}
                {formatDate(values.date)}.
              </p>
              <button
                type="button"
                onClick={reset}
                className="mt-3 text-sm underline"
              >
                Book another
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={handleSubmit}>
              <fieldset
                disabled={sending}
                className="grid gap-3 disabled:opacity-60 sm:grid-cols-2"
              >
                <Field id="name" label="Name" error={errors.name}>
                  <input
                    {...bind("name")}
                    placeholder="Name *"
                    autoComplete="name"
                  />
                </Field>

                <Field id="email" label="Email" error={errors.email}>
                  <input
                    {...bind("email")}
                    type="email"
                    placeholder="Email"
                    autoComplete="email"
                  />
                </Field>

                <Field id="mobile" label="Mobile number" error={errors.mobile}>
                  <input
                    {...bind("mobile")}
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    placeholder="Mobile number *"
                    onChange={(e) =>
                      update(
                        "mobile",
                        e.target.value.replace(/\D/g, "").slice(0, 10),
                      )
                    }
                  />
                </Field>

                <Field id="reason" label="Reason for visit">
                  <select {...bind("reason")}>
                    <option value="">Reason for visit</option>
                    {REASONS.map((reason) => (
                      <option key={reason}>{reason}</option>
                    ))}
                  </select>
                </Field>

                <div>
                  <DatePicker
                    value={values.date}
                    min={today}
                    invalid={!!errors.date}
                    onChange={(date) => update("date", date)}
                  />
                  <ErrorText>{errors.date}</ErrorText>
                </div>

                <Field id="message" label="Message">
                  <input {...bind("message")} placeholder="Message" />
                </Field>
              </fieldset>

              {failed && (
                <p role="alert" className="mt-2 text-sm text-[#162435]">
                  Something went wrong, please try again.
                </p>
              )}

              <div className="mt-4 md:mt-6 flex h-12 items-center justify-start">
                <Magnetic
                  className={`w-full transition-all duration-500 motion-reduce:transition-none ${sending ? "sm:w-3/4" : "sm:w-1/2"}`}
                >
                  <button
                    type="submit"
                    disabled={sending}
                    className={`relative w-full overflow-hidden rounded-full font-medium uppercase tracking-[0.05em] transition-all duration-500 hover:cursor-pointer motion-reduce:transition-none ${sending ? "h-4 border border-[#162435]/30 bg-white text-[10px] leading-none text-neutral-800" : "h-12 bg-[#162435] text-white hover:bg-white hover:text-[#162435]"}`}
                  >
                    {progress === null ? (
                      <span data-magnet>Submit</span>
                    ) : (
                      <span
                        role="progressbar"
                        aria-label="Sending request"
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={progress}
                        className="absolute inset-0"
                      >
                        <span
                          className="absolute inset-y-0 left-0 bg-[#162435] transition-[width] duration-100"
                          style={{ width: `${progress}%` }}
                        />
                        <span className="absolute inset-0 grid place-items-center">
                          {progress}%
                        </span>
                        <span
                          aria-hidden
                          className="absolute inset-0 grid place-items-center text-white"
                          style={{
                            clipPath: `inset(0 ${100 - progress}% 0 0)`,
                          }}
                        >
                          {progress}%
                        </span>
                      </span>
                    )}
                  </button>
                </Magnetic>
              </div>
            </form>
          )}
        </div>

        <aside className="relative flex min-h-[360px] flex-col justify-between gap-8 overflow-hidden rounded-md bg-[#162435] xl:py-8 py-6 px-4 xl:px-8 text-white md:min-h-[420px]">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[url('/assets/wood-rings.jpeg')] bg-cover bg-center opacity-20 mix-blend-luminosity"
          />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-[0.01em] leading-[1.1] text-white md:text-4xl">
              Bringing
              <br />
              <span className="text-[#c49a5a]">Statement</span>
              <br />
              to life
            </h2>

            <Magnetic>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noreferrer"
                className={`${roundButton} flex shrink-0 items-center px-5 text-sm`}
              >
                <span data-magnet>
                  <span className="flex items-center gap-1.5">
                    <Icon path={ICONS.directions} />
                    Directions
                  </span>
                </span>
              </a>
            </Magnetic>
          </div>

          <div className="relative z-10 flex items-end justify-between gap-4">
            <div className="flex min-w-0 flex-col gap-2 text-xs xl:text-sm leading-relaxed">
              {isOpen !== null && (
                <p className="flex items-start gap-2">
                  <Icon path={ICONS.clock} />
                  <span>
                    {isOpen
                      ? `Open now, till ${formatHour(STORE.closes)}`
                      : `Closed, opens ${formatHour(STORE.opens)} (Mon to Sat)`}
                  </span>
                </p>
              )}

              <address className="flex items-start gap-2 not-italic">
                <Icon path={ICONS.home} />
                <span>
                  {STORE.address}
                  <br />
                  {STORE.landmark}
                </span>
              </address>
            </div>

            <div className="flex shrink-0 gap-2 xl:gap-3">
              {CONTACTS.map((contact) => (
                <Magnetic key={contact.label}>
                  <a
                    href={contact.href}
                    target={contact.newTab ? "_blank" : undefined}
                    rel={contact.newTab ? "noreferrer" : undefined}
                    className={`${roundButton} grid h-11 w-11 place-items-center`}
                    aria-label={contact.label}
                    title={contact.label}
                  >
                    <span data-magnet>
                      <Icon path={contact.icon} />
                    </span>
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
