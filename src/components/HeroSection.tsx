
"use client";

import Link from "next/link";
import {
  Music2,
  ChartNoAxesColumnIncreasing,
  Mic,
  FlaskConical,
  PartyPopper,
  MessageSquare,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const categories = [
  { name: "Concerts", icon: Music2, color: "bg-[#174b4b]" },
  { name: "Sports", icon: ChartNoAxesColumnIncreasing, color: "bg-[#061111]" },
  { name: "Stand-up", icon: Mic, color: "bg-[#174b4b]" },
  { name: "Workshops", icon: FlaskConical, color: "bg-[#061111]" },
  { name: "Festivals", icon: PartyPopper, color: "bg-[#174b4b]" },
  { name: "Conferences", icon: MessageSquare, color: "bg-[#061111]" },
];

export default function HeroSection() {
  return (
    <section className="w-full bg-[#f1f5f4]">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">

        {/* Heading and Search */}
        <div className="mb-10 grid grid-cols-1 items-end gap-8 md:grid-cols-2 md:gap-12">

          {/* Main Heading */}
          <div>
            <h1 className="text-[54px] font-extrabold leading-[0.98] tracking-[-0.055em] text-[#071313] sm:text-[68px] lg:text-[76px]">
              Good seats
              <br />
              go first.
            </h1>
          </div>

          {/* Description and Search */}
          <div className="w-full max-w-[470px] md:ml-auto">
            <p className="mb-4 text-base leading-7 text-[#465653] sm:text-lg sm:leading-8">
              Concerts, workshops, runs and festivals across
              Bangladesh, with a live count of every seat left.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();

                const formData = new FormData(e.currentTarget);
                const search = formData.get("search")?.toString().trim();

                if (search) {
                  window.location.href = `/events?search=${encodeURIComponent(search)}`;
                }
              }}
              className="flex h-14 items-center gap-2 rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm sm:h-16"
            >
              <Input
                name="search"
                type="search"
                placeholder="Event, artist or venue"
                className="h-full border-0 bg-transparent px-4 text-base shadow-none placeholder:text-gray-500 focus-visible:ring-0 sm:text-lg"
              />

              <Button
                type="submit"
                className="h-full rounded-lg bg-[#a8e12e] px-7 text-base font-bold text-black hover:bg-[#96cf20] sm:px-9 sm:text-lg"
              >
                Search
              </Button>
            </form>
          </div>
        </div>

        {/* Featured Event */}
        <div className="mb-12 grid overflow-hidden rounded-[22px] bg-[#174b4b] md:grid-cols-[1fr_27%]">

          {/* Event Artwork */}
          <div className="relative flex min-h-[370px] items-end overflow-hidden p-7 sm:min-h-[420px] sm:p-10 lg:min-h-[430px]">

            {/* Circular Artwork */}
            <div className="pointer-events-none absolute -bottom-[390px] left-[74%] -translate-x-1/2 sm:-bottom-[380px]">

              <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[25px] border-[#286967]" />

              <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[25px] border-[#a8e12e]" />

              <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[23px] border-[#082f2f]" />

              <div className="absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[25px] border-[#ff765c]" />

              <div className="absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[22px] border-[#f1f0db]" />

              <div className="absolute left-1/2 top-1/2 h-[200px] w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[20px] border-[#082f2f]" />

              <div className="absolute left-1/2 top-1/2 h-[120px] w-[120px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a8e12e]" />

            </div>

            {/* Event Badges */}
            <div className="absolute left-7 top-7 z-10 flex gap-2 sm:left-10 sm:top-10">
              <Badge className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#071313] hover:bg-white">
                Featured
              </Badge>

              <Badge className="rounded-full bg-[#082f2f] px-4 py-1.5 text-sm font-bold text-white hover:bg-[#082f2f]">
                Concert
              </Badge>
            </div>

            {/* Event Details */}
            <div className="relative z-10 max-w-[340px]">
              <h2 className="mb-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                Winter
                <br />
                Frequencies
              </h2>

              <p className="text-base leading-7 text-gray-100 sm:text-lg">
                Fri 15 Jan 2027, 6:00 PM
                <br />
                Rabindra Sarobar, Dhanmondi, Dhaka
              </p>
            </div>
          </div>

          {/* Ticket Information */}
          <div className="flex flex-col justify-between bg-white p-7 sm:p-9 lg:p-8">

            <div>
              <p className="text-base font-medium text-gray-500 sm:text-lg">
                Tickets from
              </p>

              <h3 className="mb-8 text-4xl font-extrabold tracking-tight text-[#071313] sm:text-5xl">
                ৳1,200
              </h3>

              {/* Available Seats */}
              <div className="mb-3 flex items-center justify-between gap-2">
                <p className="text-base font-bold text-[#071313] sm:text-lg">
                  86 seats left
                </p>

                <p className="text-sm text-gray-500 sm:text-base">
                  of 600
                </p>
              </div>

              {/* Seat Indicator */}
              <div className="flex h-6 items-center gap-[3px] overflow-hidden">
                {Array.from({ length: 30 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-5 min-w-[3px] flex-1 ${
                      i >= 26
                        ? "bg-[#a8e12e]"
                        : "bg-[#cbd5d5]"
                    }`}
                  />
                ))}
              </div>

              <p className="mt-4 text-sm leading-6 text-gray-500 sm:text-base">
                The green marks are what is still open.
              </p>
            </div>

            {/* Get Tickets */}
            <Link
              href="/events/winter-frequencies"
              className="mt-8 flex h-14 w-full items-center justify-center rounded-xl bg-[#a8e12e] text-base font-bold text-black transition-colors hover:bg-[#96cf20] sm:text-lg"
            >
              Get tickets
            </Link>
          </div>
        </div>

        {/* Event Categories */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={`/events?category=${encodeURIComponent(category.name.toLowerCase())}`}
                className={`group flex min-h-[115px] flex-col justify-between rounded-xl p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:min-h-[130px] sm:p-6 ${category.color}`}
              >
                <Icon
                  className="h-7 w-7 text-[#a8e12e] transition-transform group-hover:scale-110"
                  strokeWidth={1.8}
                />

                <span className="text-base font-bold text-white sm:text-lg">
                  {category.name}
                </span>
              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}