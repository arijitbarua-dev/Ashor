"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, ChevronRight, Clock, Search, Ticket, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EventThumbnail, type EventArtworkKind } from "@/app/components/dashboard/overview-shared";
import { cn } from "@/lib/utils";

type AdminEventStatus = "In review" | "Live" | "Sold out" | "Rejected" | "Taken down";

type ExtendedArtwork = EventArtworkKind | "deadpan" | "lantern" | "builders";

interface AdminEventRow {
  id: string;
  name: string;
  organizer: string;
  category: string;
  dateAndCity: string;
  seats: string;
  sold: string;
  status: AdminEventStatus;
  artwork: ExtendedArtwork;
}

const INITIAL_EVENTS: AdminEventRow[] = [
  {
    id: "spring-jam",
    name: "Spring Jam",
    organizer: "Northbound Live",
    category: "Concert",
    dateAndCity: "26 Feb 2027, Dhaka",
    seats: "1,500",
    sold: "0",
    status: "In review",
    artwork: "spring-jam",
  },
  {
    id: "block-print-sunday",
    name: "Block Print Sunday",
    organizer: "Mati Studio",
    category: "Workshop",
    dateAndCity: "14 Feb 2027, Dhaka",
    seats: "24",
    sold: "0",
    status: "In review",
    artwork: "clay-pot",
  },
  {
    id: "harbour-shorts",
    name: "Harbour Shorts",
    organizer: "Cine Commons",
    category: "Festival",
    dateAndCity: "20 Feb 2027, Chattogram",
    seats: "180",
    sold: "0",
    status: "In review",
    artwork: "harbour-shorts",
  },
  {
    id: "winter-frequencies",
    name: "Winter Frequencies",
    organizer: "Northbound Live",
    category: "Concert",
    dateAndCity: "15 Jan 2027, Dhaka",
    seats: "600",
    sold: "514",
    status: "Live",
    artwork: "winter-frequencies",
  },
  {
    id: "deadpan-district",
    name: "Deadpan District",
    organizer: "Deadpan Collective",
    category: "Stand-up",
    dateAndCity: "7 Jan 2027, Dhaka",
    seats: "120",
    sold: "111",
    status: "Live",
    artwork: "deadpan",
  },
  {
    id: "lantern-qawwali-night",
    name: "Lantern Qawwali Night",
    organizer: "Northbound Live",
    category: "Concert",
    dateAndCity: "21 Jan 2027, Chattogram",
    seats: "300",
    sold: "300",
    status: "Sold out",
    artwork: "lantern",
  },
  {
    id: "builders-summit-2027",
    name: "Builders Summit 2027",
    organizer: "Builders Forum",
    category: "Conference",
    dateAndCity: "6 Feb 2027, Dhaka",
    seats: "900",
    sold: "470",
    status: "Live",
    artwork: "builders",
  },
];

function AdminEventThumb({ kind }: { kind: ExtendedArtwork }) {
  if (kind === "deadpan") {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#FDE68A" />
        <path d="M12 36L28 16L36 22L22 36Z" fill="#0D2627" />
        <circle cx="24" cy="15" r="5.5" fill="#F06B47" />
        <rect x="21" y="13" width="6" height="2" rx="1" fill="#0D2627" />
      </svg>
    );
  }
  if (kind === "lantern") {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#1E1B4B" />
        <rect x="13" y="11" width="14" height="19" rx="5" fill="#F59E0B" />
        <rect x="16" y="14" width="8" height="13" rx="3" fill="#FEF3C7" />
        <path d="M20 4V11" stroke="#F59E0B" strokeWidth="2" />
      </svg>
    );
  }
  if (kind === "builders") {
    return (
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0 rounded-lg" aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#1E1B4B" />
        <rect x="6" y="8" width="13" height="10" rx="2" fill="#6366F1" />
        <rect x="21" y="8" width="13" height="10" rx="2" fill="#A9DF32" />
        <rect x="6" y="21" width="13" height="11" rx="2" fill="#38BDF8" />
        <rect x="21" y="21" width="13" height="11" rx="2" fill="#F472B6" />
      </svg>
    );
  }
  return <EventThumbnail kind={kind} />;
}

function AdminEventStatusBadge({ status }: { status: AdminEventStatus }) {
  switch (status) {
    case "In review":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3DFB1] bg-[#FEF6E6] px-2.5 py-0.5 text-xs font-medium text-[#9A6B16]">
          <Clock className="h-3 w-3" />
          In review
        </span>
      );
    case "Live":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E8A8] bg-[#EDF5D9] px-2.5 py-0.5 text-xs font-medium text-[#4E6D13]">
          <Check className="h-3 w-3" />
          Live
        </span>
      );
    case "Sold out":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071414] px-2.5 py-0.5 text-xs font-medium text-white">
          <Ticket className="h-3 w-3" />
          Sold out
        </span>
      );
    case "Rejected":
    case "Taken down":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C6C6] bg-[#FDF1F1] px-2.5 py-0.5 text-xs font-medium text-[#B83232]">
          <X className="h-3 w-3" />
          {status}
        </span>
      );
  }
}

export default function EventsPage() {
  const [events, setEvents] = useState<AdminEventRow[]>(INITIAL_EVENTS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((ev) => {
      const matchesSearch =
        !q ||
        ev.name.toLowerCase().includes(q) ||
        ev.organizer.toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === "All categories" || ev.category === categoryFilter;
      const matchesStatus =
        statusFilter === "All statuses" || ev.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [events, search, categoryFilter, statusFilter]);

  const handleStatusChange = (id: string, nextStatus: AdminEventStatus) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, status: nextStatus } : ev))
    );
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
          Events
        </h1>
        <p className="mt-1 text-sm text-[#5F7373]">
          Review new events and take down any that break the rules.
        </p>
      </div>

      {/* SEARCH & FILTERS */}
      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7F7F]" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by event or organizer"
            className="h-10 rounded-lg border-[#D5E0E0] bg-white pl-10 text-sm text-[#071414] placeholder:text-[#7E9292] focus-visible:ring-[#12494B]"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <select
              aria-label="Filter by category"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B] sm:w-44"
            >
              <option value="All categories">All categories</option>
              <option value="Concert">Concert</option>
              <option value="Workshop">Workshop</option>
              <option value="Festival">Festival</option>
              <option value="Stand-up">Stand-up</option>
              <option value="Conference">Conference</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>

          <div className="relative">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B] sm:w-40"
            >
              <option value="All statuses">All statuses</option>
              <option value="In review">In review</option>
              <option value="Live">Live</option>
              <option value="Sold out">Sold out</option>
              <option value="Rejected">Rejected</option>
              <option value="Taken down">Taken down</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>
        </div>
      </div>

      {/* EVENTS TABLE */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC] bg-white">
        <table className="w-full min-w-[740px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
              <th className="px-4 py-3 font-medium">Event</th>
              <th className="px-4 py-3 font-medium">Date and city</th>
              <th className="px-4 py-3 font-medium">Seats</th>
              <th className="px-4 py-3 font-medium">Sold</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5ECEC] text-sm">
            {filteredEvents.map((event) => (
              <tr key={event.id} className="bg-white hover:bg-[#FAFDFD]">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <AdminEventThumb kind={event.artwork} />
                    <div>
                      <p className="font-semibold text-[#071414]">
                        {event.name}
                      </p>
                      <p className="text-xs text-[#6B7F7F]">
                        {event.organizer}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                  {event.dateAndCity}
                </td>
                <td className="px-4 py-3.5 text-sm font-medium text-[#071414]">
                  {event.seats}
                </td>
                <td className="px-4 py-3.5 text-sm font-medium text-[#071414]">
                  {event.sold}
                </td>
                <td className="px-4 py-3.5">
                  <AdminEventStatusBadge status={event.status} />
                </td>
                <td className="px-4 py-3.5 text-right">
                  {event.status === "In review" ? (
                    <div className="inline-flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => handleStatusChange(event.id, "Live")}
                        className="h-8 rounded-lg bg-[#12494B] px-3.5 text-xs font-semibold text-white hover:bg-[#0D3739]"
                      >
                        Approve
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => handleStatusChange(event.id, "Rejected")}
                        className="h-8 rounded-lg border-[#E8B4B4] bg-white px-3.5 text-xs font-semibold text-[#C24141] hover:bg-red-50"
                      >
                        Reject
                      </Button>
                    </div>
                  ) : (
                    (event.status === "Live" || event.status === "Sold out") && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          handleStatusChange(event.id, "Taken down")
                        }
                        className="h-8 rounded-lg border-[#E8B4B4] bg-white px-3.5 text-xs font-semibold text-[#C24141] hover:bg-red-50"
                      >
                        Take down
                      </Button>
                    )
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FOOTER PAGINATION */}
      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-[#5F7373]">
          Showing 1 to {filteredEvents.length} of 46 events
        </p>

        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={cn(
                "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border text-xs font-semibold transition-colors",
                currentPage === page
                  ? "border-[#12494B] bg-[#12494B] text-white"
                  : "border-[#D5E0E0] bg-white text-[#071414] hover:bg-gray-50"
              )}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(4, p + 1))}
            className="flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#071414] hover:bg-gray-50"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
