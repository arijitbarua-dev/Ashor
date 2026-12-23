"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Plus, Pencil, Trash2, Check, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

const events = [
  ["Winter Frequencies", "15 Jan 2027, Randolph Sarobar", "฿1,200", "514 of 600", "Live", "blue"],
  ["Short Reel Festival", "29 Jan 2027, Shilpakala Academy", "฿300", "210 of 350", "Live", "purple"],
  ["Lantern Qawwali Night", "21 Jan 2027, Foy’s Lake", "฿950", "300 of 300", "Sold out", "orange"],
  ["Spring Jam", "26 Feb 2027, Army Stadium", "฿700", "0 of 1,500", "In review", "pink"],
  ["Rooftop Acoustic", "No date yet", "Not set", "Seats not set", "Draft", "green"],
];

export default function EventsPage() {
  const [search, setSearch] = useState("");

  const filtered = events.filter((event) =>
    event[0].toLowerCase().includes(search.toLowerCase())
  );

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

          <Select defaultValue="all">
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

          <Select defaultValue="newest">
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
                {filtered.map(([name, date, price, sold, status, color]) => (
                  <tr key={name} className="hover:bg-slate-50">
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className={`h-12 w-12 shrink-0 rounded-xl bg-${color}-100`} />
                        <div>
                          <p className="font-semibold">{name}</p>
                          <p className="mt-1 text-sm text-slate-500">{date}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 font-medium">{price}</td>
                    <td className="px-5 text-slate-600">{sold}</td>
                    <td className="px-5">
                      <Badge variant="outline" className="gap-1 rounded-full px-3 py-1">
                        {status === "Live" ? <Check className="h-4 w-4 text-green-600" /> : <Circle className="h-3 w-3 text-slate-400" />}
                        {status}
                      </Badge>
                    </td>
                    <td className="px-5">
                      <div className="flex gap-2">
                        <Link href="/organizer/edit-event">
                          <Button variant="outline" size="sm" className="rounded-lg">
                            <Pencil className="mr-1 h-4 w-4" /> Edit
                          </Button>
                        </Link>
                        {status !== "Live" && (
                          <Button variant="outline" size="sm" className="rounded-lg text-red-600">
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