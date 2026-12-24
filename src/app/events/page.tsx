"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";
import { ChevronDown, ChevronRight, Search } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  getApprovedEventsAction,
  type EventRecord,
} from "@/lib/actions/events";

const PAGE_SIZE = 8;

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

function EventsPageContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const initialCategory = searchParams.get("category") || "All categories";

  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [city, setCity] = useState("All cities");
  const [sortBy, setSortBy] = useState("Latest first");
  const [hideSoldOut, setHideSoldOut] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setCategory(searchParams.get("category") || "All categories");
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await getApprovedEventsAction();
      if (!cancelled) {
        setEvents(data);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(events.map((e) => e.category).filter(Boolean)));
    return ["All categories", ...unique];
  }, [events]);

  const cities = useMemo(() => {
    const unique = Array.from(new Set(events.map((e) => e.city).filter(Boolean)));
    return ["All cities", ...unique];
  }, [events]);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = events.filter((ev) => {
      const matchesSearch =
        !q ||
        ev.name.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q) ||
        ev.city.toLowerCase().includes(q) ||
        ev.organizerName.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q);
      const matchesCategory =
        category === "All categories" ||
        ev.category.toLowerCase() === category.toLowerCase() ||
        ev.category.toLowerCase() === category.toLowerCase().replace(/s$/, "");
      const matchesCity =
        city === "All cities" || ev.city.toLowerCase() === city.toLowerCase();
      const matchesSoldOut =
        !hideSoldOut || (ev.remainingSeats > 0 && ev.status !== "Sold out");
      return matchesSearch && matchesCategory && matchesCity && matchesSoldOut;
    });

    const sorted = [...list];
    if (sortBy === "Price: low to high") {
      sorted.sort((a, b) => a.minPrice - b.minPrice);
    } else if (sortBy === "Price: high to low") {
      sorted.sort((a, b) => b.minPrice - a.minPrice);
    } else if (sortBy === "Soonest first") {
      sorted.sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
    }
    return sorted;
  }, [events, search, category, city, hideSoldOut, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedEvents = filteredEvents.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAFA]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-8 sm:px-8">
        {/* HEADING */}
        <h1 className="text-3xl font-bold tracking-tight text-[#071414] sm:text-4xl">
          Events
        </h1>

        {/* FILTER BAR */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5 rounded-xl border border-[#E5ECEC] bg-white p-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7F7F]" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search event, venue or category"
              className="h-10 rounded-lg border-[#D5E0E0] bg-white pl-10 text-sm text-[#071414] placeholder:text-[#7E9292] focus-visible:ring-[#12494B]"
            />
          </div>

          <div className="relative">
            <select
              aria-label="Filter by category"
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-8 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B]"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>

          <div className="relative">
            <select
              aria-label="Filter by city"
              value={city}
              onChange={(e) => {
                setCity(e.target.value);
                setCurrentPage(1);
              }}
              className="h-10 appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-8 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B]"
            >
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>

          <div className="relative">
            <select
              aria-label="Sort events"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-10 appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-8 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B]"
            >
              <option value="Latest first">Latest first</option>
              <option value="Soonest first">Soonest first</option>
              <option value="Price: low to high">Price: low to high</option>
              <option value="Price: high to low">Price: high to low</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>

          <label className="flex cursor-pointer items-center gap-2 px-2 text-xs font-medium text-[#071414]">
            <input
              type="checkbox"
              checked={hideSoldOut}
              onChange={(e) => {
                setHideSoldOut(e.target.checked);
                setCurrentPage(1);
              }}
              className="h-4 w-4 rounded border-[#B8C9C9] accent-[#12494B]"
            />
            Hide sold out
          </label>
        </div>

        {/* COUNT */}
        <p className="mt-4 text-xs font-medium text-[#5F7373]">
          {loading
            ? "Loading approved events..."
            : `Showing ${filteredEvents.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1} to ${Math.min(
                safePage * PAGE_SIZE,
                filteredEvents.length
              )} of ${filteredEvents.length} events`}
        </p>

        {/* EVENTS GRID */}
        {!loading && paginatedEvents.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-[#E5ECEC] bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#071414]">
              No approved events available yet
            </p>
            <p className="mt-1 text-sm text-[#5F7373]">
              Once an organizer creates an event and an admin approves it, it
              will appear here.
            </p>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {paginatedEvents.map((event) => {
              const badge = parseDateBadge(event.date);
              const isSoldOut =
                event.remainingSeats === 0 || event.status === "Sold out";
              const totalTicks = 26;
              const soldRatio =
                event.totalSeats > 0 ? event.soldSeats / event.totalSeats : 0;
              const soldTicks = Math.round(soldRatio * totalTicks);

              return (
                <article
                  key={event._id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-[#E5ECEC] bg-white transition-shadow hover:shadow-md"
                >
                  {/* POSTER */}
                  <Link
                    href={`/events/${event._id}`}
                    className="relative block aspect-[4/4.1] w-full overflow-hidden bg-[#0D2627]"
                  >
                    {event.posterUrl ? (
                      <img
                        src={event.posterUrl}
                        alt={event.name}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#12494B] p-4 text-center text-lg font-bold text-white">
                        {event.name}
                      </div>
                    )}

                    {/* DATE BADGE */}
                    <div className="absolute top-3 left-3 rounded-lg bg-white px-2.5 py-1 text-center shadow-xs">
                      <span className="block text-sm leading-none font-bold text-[#071414]">
                        {badge.day}
                      </span>
                      {badge.month && (
                        <span className="mt-0.5 block text-[10px] font-medium text-[#5F7373]">
                          {badge.month}
                        </span>
                      )}
                    </div>
                  </Link>

                  {/* DETAILS */}
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <Link href={`/events/${event._id}`}>
                        <h2 className="truncate text-base font-bold text-[#071414] hover:text-[#12494B]">
                          {event.name}
                        </h2>
                      </Link>
                      <p className="mt-1 text-xs text-[#5F7373]">
                        {event.date}, {event.starts}
                      </p>
                      <p className="truncate text-xs text-[#5F7373]">
                        {event.venue}, {event.city}
                      </p>
                    </div>

                    {/* AVAILABILITY + PRICE STRIP */}
                    <div
                      className={cn(
                        "mt-3.5 rounded-xl p-3",
                        isSoldOut ? "bg-[#F2F5F5]" : "bg-[#EDF5D9]/75"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex flex-1 items-center gap-[2px]">
                          {Array.from({ length: totalTicks }).map((_, idx) => (
                            <span
                              key={idx}
                              className={cn(
                                "h-2.5 flex-1 rounded-[1px]",
                                idx >= soldTicks && !isSoldOut
                                  ? "bg-[#6B8E23]"
                                  : "bg-[#D5DEDE]"
                              )}
                            />
                          ))}
                        </div>
                        <span className="shrink-0 text-[11px] font-semibold text-[#071414]">
                          {isSoldOut
                            ? "Sold out"
                            : `${event.remainingSeats} left`}
                        </span>
                      </div>

                      <div className="mt-3 flex items-end justify-between gap-2">
                        <div>
                          <span className="block text-[10px] font-medium text-[#5F7373]">
                            From
                          </span>
                          <span className="text-sm font-bold text-[#071414]">
                            ৳{event.minPrice.toLocaleString()}
                          </span>
                        </div>

                        {isSoldOut ? (
                          <Button
                            type="button"
                            disabled
                            className="h-8 rounded-lg bg-[#E5ECEC] px-3.5 text-xs font-semibold text-[#7E9292]"
                          >
                            Sold out
                          </Button>
                        ) : (
                          <Link href={`/events/${event._id}`}>
                            <Button
                              type="button"
                              className="h-8 rounded-lg bg-[#12494B] px-3.5 text-xs font-semibold text-white hover:bg-[#0D3739]"
                            >
                              Book now
                            </Button>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* PAGINATION */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-xs text-[#5F7373]">
            Page {safePage} of {totalPages}
          </p>

          <div className="flex items-center gap-1.5">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const page = idx + 1;
              return (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={cn(
                    "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border text-xs font-semibold transition-colors",
                    safePage === page
                      ? "border-[#12494B] bg-[#12494B] text-white"
                      : "border-[#D5E0E0] bg-white text-[#071414] hover:bg-gray-50"
                  )}
                >
                  {page}
                </button>
              );
            })}
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#071414] hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function EventsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F7FAFA] text-sm text-[#5F7373]">
          Loading events...
        </div>
      }
    >
      <EventsPageContent />
    </Suspense>
  );
}