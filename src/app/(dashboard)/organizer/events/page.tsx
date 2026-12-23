"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Search, Plus, Pencil, Trash2, Check, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useSession } from "@/lib/auth-client";
import {
  deleteEventAction,
  getOrganizerEventsAction,
  type EventRecord,
} from "@/lib/actions/events";

export default function EventsPage() {
  const { data: session } = useSession();
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await getOrganizerEventsAction(session?.user?.email || undefined);
      if (!cancelled) {
        setEvents(data);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [session?.user?.email]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = events.filter((event) => {
      const matchesSearch =
        !q ||
        event.name.toLowerCase().includes(q) ||
        event.venue.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === "all" ||
        (statusFilter === "live" && event.status === "Live") ||
        (statusFilter === "draft" && event.status === "Draft") ||
        (statusFilter === "review" && event.status === "In review");
      return matchesSearch && matchesStatus;
    });

    if (sortOrder === "oldest") {
      return [...list].reverse();
    }
    return list;
  }, [events, search, statusFilter, sortOrder]);

  const handleDelete = async (id: string) => {
    setError(null);
    const res = await deleteEventAction(id);
    if (res.error) {
      setError(res.error);
      return;
    }
    setEvents((prev) => prev.filter((e) => e._id !== id));
  };

  return (
    <main className="min-h-screen bg-[#f6f7f9] px-4 py-8 text-[#17202a] sm:px-6 lg:px-10">
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              My events
            </h1>
            <p className="mt-2 max-w-2xl text-base text-slate-500">
              Only own your own events. Once tickets are sold, an event can be
              edited but not deleted.
            </p>
          </div>

          <Link href="/organizer/create-event">
            <Button className="h-11 rounded-xl bg-[#087f5b] px-5 text-base hover:bg-[#066b4d]">
              <Plus className="mr-2 h-5 w-5" /> Create event
            </Button>
          </Link>
        </div>

        {error && (
          <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <div className="mt-8 flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search your events"
              className="h-12 rounded-xl border-slate-200 bg-white pl-11 text-base"
            />
          </div>

          <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v || "all")}>
            <SelectTrigger className="h-12 w-full rounded-xl bg-white text-base md:w-48">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="live">Live</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="review">In review</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortOrder} onValueChange={(v) => setSortOrder(v || "newest")}>
            <SelectTrigger className="h-12 w-full rounded-xl bg-white text-base md:w-48">
              <SelectValue placeholder="Newest first" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest first</SelectItem>
              <SelectItem value="oldest">Oldest first</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">
              <thead className="border-b bg-slate-50 text-sm text-slate-500">
                <tr>
                  {["Event", "From", "Sold", "Status", "Actions"].map((h) => (
                    <th key={h} className="px-5 py-4 font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-sm text-slate-500">
                      Loading your events...
                    </td>
                  </tr>
                )}

                {!loading && filtered.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-5 py-8 text-center text-sm text-slate-500">
                      No events found. Click &quot;Create event&quot; to submit your first event.
                    </td>
                  </tr>
                )}

                {!loading &&
                  filtered.map((event) => (
                    <tr key={event._id} className="hover:bg-slate-50">
                      <td className="px-5 py-5">
                        <div className="flex items-center gap-3">
                          {event.posterUrl ? (
                            <img
                              src={event.posterUrl}
                              alt={event.name}
                              className="h-12 w-12 shrink-0 rounded-xl object-cover"
                            />
                          ) : (
                            <div className="h-12 w-12 shrink-0 rounded-xl bg-emerald-100" />
                          )}
                          <div>
                            <p className="font-semibold">{event.name}</p>
                            <p className="mt-1 text-sm text-slate-500">
                              {event.date}, {event.venue}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 font-medium">
                        ৳{event.minPrice.toLocaleString()}
                      </td>
                      <td className="px-5 text-slate-600">
                        {event.soldSeats} of {event.totalSeats}
                      </td>
                      <td className="px-5">
                        <Badge variant="outline" className="gap-1 rounded-full px-3 py-1">
                          {event.status === "Live" ? (
                            <Check className="h-4 w-4 text-green-600" />
                          ) : (
                            <Circle className="h-3 w-3 text-slate-400" />
                          )}
                          {event.status}
                        </Badge>
                      </td>
                      <td className="px-5">
                        <div className="flex gap-2">
                          <Link href={`/organizer/edit-event?id=${event._id}`}>
                            <Button variant="outline" size="sm" className="rounded-lg">
                              <Pencil className="mr-1 h-4 w-4" /> Edit
                            </Button>
                          </Link>
                          {event.status !== "Live" && event.soldSeats === 0 && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => handleDelete(event._id)}
                              className="rounded-lg text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <p className="border-t px-5 py-4 text-sm text-slate-500">
            Showing {filtered.length} of {events.length} events
          </p>
        </div>
      </section>
    </main>
  );
}
