import { LuCalendarCheck, LuNavigation, LuPhone } from "react-icons/lu";

const PHONE = "+910000000000";
const MAP_URL =
  "https://www.google.com/maps/dir/?api=1&destination=YOUR+ADDRESS";
const CONSULT_URL = "#consultation";

const linkClass =
  "flex flex-col items-center gap-1 text-[13px] font-semibold tracking-tight text-neutral-800";

export default function MobileBottomBar() {
  return (
    <>
      <div
        aria-hidden
        className="h-[calc(77px+env(safe-area-inset-bottom))] md:hidden"
      />

      <nav
        aria-label="Quick actions"
        className="font-manrope fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-3 border-t border-neutral-200 bg-white px-3 pb-[calc(10px+env(safe-area-inset-bottom))] pt-2.5 md:hidden"
      >
        <a href={`tel:${PHONE}`} className={`${linkClass} px-4`}>
          <LuPhone className="h-[22px] w-[22px] text-[#162435]" aria-hidden />
          Call
        </a>

        <a
          href={MAP_URL}
          target="_blank"
          rel="noreferrer"
          className={linkClass}
        >
          <LuNavigation
            className="h-[22px] w-[22px] text-[#162435]"
            aria-hidden
          />
          Directions
        </a>

        <a
          href={CONSULT_URL}
          className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#162435] px-10 md:px-12 text-base font-bold tracking-wide text-white active:bg-[#162435]/90"
        >
          <LuCalendarCheck className="h-5 w-5" aria-hidden />
          Consultation
        </a>
      </nav>
    </>
  );
}
