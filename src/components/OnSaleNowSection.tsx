"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getApprovedEventsAction,
  type EventRecord,
} from "@/lib/actions/events";

function parseDateBadge(dateStr: string): { day: string; month: string } {
  const parts = dateStr.trim().split(/\s+/);
  if (parts.length >= 2 && /^\d+$/.test(parts[0])) {
    return { day: parts[0], month: parts[1].slice(0, 3) };
  }
  const dt = new Date(dateStr);
  if (!Number.isNaN(dt.getTime())) {
    return {
      day: String(dt.getDate()),
      month: dt.toLocaleDateString("en-US", { month: "short" }),
    };
  }
  return { day: "—", month: "" };
}

function EventCard({ event }: { event: EventRecord }) {
  const badge = parseDateBadge(event.date);
  const isSoldOut =
    event.remainingSeats === 0 || event.status === "Sold out";
  const totalTicks = 25;
  const soldRatio =
    event.totalSeats > 0 ? event.soldSeats / event.totalSeats : 0;
  const soldTicks = Math.round(soldRatio * totalTicks);

  return (
    <article className="min-w-0">
      {/* Poster */}
      <Link
        href={`/events/${event._id}`}
        className="relative block aspect-[0.92/1] overflow-hidden rounded-xl bg-[#104e4b]"
      >
        {event.posterUrl ? (
          <img
            src={event.posterUrl}
            alt={event.name}
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center p-4 text-center text-base font-bold text-white">
            {event.name}
          </div>
        )}

        {/* Date badge */}
        <div className="absolute left-2.5 top-0 z-10 flex h-9 w-8 flex-col items-center justify-center rounded-b-lg bg-white text-gray-950 shadow-sm">
          <span className="text-sm font-bold leading-4">{badge.day}</span>
          {badge.month && (
            <span className="text-[10px] font-semibold">{badge.month}</span>
          )}
        </div>
      </Link>

      {/* Event information */}
      <div className="mt-2.5 space-y-0.5">
        <Link href={`/events/${event._id}`}>
          <h3 className="truncate text-sm font-bold tracking-tight text-[#101c1b] hover:text-[#104e4b] sm:text-base">
            {event.name}
          </h3>
        </Link>

        <p className="text-xs text-[#596563]">
          {event.date}, {event.starts}
        </p>

        <p className="truncate text-xs text-[#596563]">
          {event.venue}, {event.city}
        </p>
      </div>

      {/* Booking section */}
      <div
        className={`mt-2.5 rounded-xl px-2.5 py-2 ${
          isSoldOut ? "bg-[#e9eeee]" : "bg-[#eef7d5]"
        }`}
      >
        {/* Availability indicator */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-1 gap-[3px] overflow-hidden">
            {Array.from({ length: totalTicks }).map((_, i) => (
              <span
                key={i}
                className={`h-2 w-[3px] shrink-0 rounded-sm ${
                  isSoldOut || i < soldTicks ? "bg-[#c5d1d0]" : "bg-[#527d28]"
                }`}
              />
            ))}
          </div>

          <span className="shrink-0 text-[9px] font-bold text-gray-900 sm:text-[10px]">
            {isSoldOut ? "Sold out" : `${event.remainingSeats} left`}
          </span>
        </div>

        <div className="my-1.5 border-t border-dashed border-[#ccd9bd]" />

        {/* Price and booking button */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] text-[#596563]">From</p>

            <p className="text-sm font-bold leading-4 text-[#101c1b]">
              ৳{event.minPrice.toLocaleString()}
            </p>
          </div>

          {isSoldOut ? (
            <Button
              size="sm"
              disabled
              className="h-8 rounded-lg bg-[#e0e6e5] px-3 text-[11px] font-semibold text-[#66716f] hover:bg-[#e0e6e5]"
            >
              Sold out
            </Button>
          ) : (
            <Link href={`/events/${event._id}`}>
              <Button
                size="sm"
                className="h-8 rounded-lg bg-[#104e4b] px-3 text-[11px] font-semibold text-white hover:bg-[#0b3d3b]"
              >
                Book now
              </Button>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function OnSaleNowSection() {
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await getApprovedEventsAction({
        upcomingOnly: true,
        limit: 8,
      });
      if (!cancelled) {
        setEvents(data);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="w-full bg-[#f3f6f5] px-4 py-8 sm:px-6 md:px-8 lg:px-12 lg:py-10">
      <div className="mx-auto max-w-[1180px]">
        {/* Section heading */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-[#101c1b] sm:text-3xl">
            On sale now
          </h1>

          <Link
            href="/events"
            className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#527d28] transition-colors hover:text-[#104e4b] sm:text-sm"
          >
            See all events
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Responsive event grid */}
        {loading ? (
          <div className="rounded-xl border border-[#dfe7e5] bg-white p-10 text-center text-sm text-[#596563]">
            Loading upcoming events...
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-xl border border-[#dfe7e5] bg-white p-10 text-center text-sm text-[#596563]">
            No upcoming events on sale right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-6">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
