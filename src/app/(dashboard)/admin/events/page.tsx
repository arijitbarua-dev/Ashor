"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, ChevronRight, Clock, Search, Ticket, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  getAdminEventsAction,
  updateEventAction,
  type EventRecord,
} from "@/lib/actions/events";

function AdminEventStatusBadge({ status }: { status: EventRecord["status"] }) {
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
    default:
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C6C6] bg-[#FDF1F1] px-2.5 py-0.5 text-xs font-medium text-[#B83232]">
          <X className="h-3 w-3" />
          {status}
        </span>
      );
  }
}

export default function EventsPage() {
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [statusFilter, setStatusFilter] = useState("All statuses");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await getAdminEventsAction();
      if (!cancelled) {
        setEvents(data);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((ev) => {
      const matchesSearch =
        !q ||
        ev.name.toLowerCase().includes(q) ||
        ev.organizerName.toLowerCase().includes(q);
      const matchesCategory =
        categoryFilter === "All categories" || ev.category === categoryFilter;
      const matchesStatus =
        statusFilter === "All statuses" || ev.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [events, search, categoryFilter, statusFilter]);

  const handleStatusChange = async (
    id: string,
    nextStatus: EventRecord["status"]
  ) => {
    const res = await updateEventAction(id, { status: nextStatus });
    if (res.error) return;
    setEvents((prev) =>
      prev.map((ev) => (ev._id === id ? { ...ev, status: nextStatus } : ev))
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
              <option value="Festival">Festival</option>
              <option value="Conference">Conference</option>
              <option value="Sports">Sports</option>
              <option value="Workshop">Workshop</option>
              <option value="Stand-up">Stand-up</option>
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
            {loading && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-sm text-[#6B7F7F]"
                >
                  Loading events...
                </td>
              </tr>
            )}

            {!loading &&
              filteredEvents.map((event) => (
                <tr key={event._id} className="bg-white hover:bg-[#FAFDFD]">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      {event.posterUrl ? (
                        <img
                          src={event.posterUrl}
                          alt={event.name}
                          className="h-10 w-10 shrink-0 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="h-10 w-10 shrink-0 rounded-lg bg-[#EDF5D9]" />
                      )}
                      <div>
                        <p className="font-semibold text-[#071414]">
                          {event.name}
                        </p>
                        <p className="text-xs text-[#6B7F7F]">
                          {event.organizerName}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                    {event.date}, {event.city}
                  </td>
                  <td className="px-4 py-3.5 text-sm font-medium text-[#071414]">
                    {event.totalSeats.toLocaleString()}
                  </td>
                  <td className="px-4 py-3.5 text-sm font-medium text-[#071414]">
                    {event.soldSeats.toLocaleString()}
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
                          onClick={() => handleStatusChange(event._id, "Live")}
                          className="h-8 rounded-lg bg-[#12494B] px-3.5 text-xs font-semibold text-white hover:bg-[#0D3739]"
                        >
                          Approve
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            handleStatusChange(event._id, "Rejected")
                          }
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
                            handleStatusChange(event._id, "Taken down")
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

            {!loading && filteredEvents.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-sm text-[#6B7F7F]"
                >
                  No events found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER PAGINATION */}
      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-[#5F7373]">
          Showing {filteredEvents.length === 0 ? 0 : 1} to{" "}
          {filteredEvents.length} of {events.length} events
        </p>

        <div className="flex items-center gap-1.5">
          {[1].map((page) => (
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
            disabled
            className="flex h-9 items-center gap-1 rounded-lg border border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#8FA3A3]"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
