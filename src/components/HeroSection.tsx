"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Music2,
  ChartNoAxesColumnIncreasing,
  Mic,
  FlaskConical,
  PartyPopper,
  MessageSquare,
} from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  getApprovedEventsAction,
  type EventRecord,
} from "@/lib/actions/events";

const categories = [
  { name: "Concerts", query: "Concert", icon: Music2, color: "bg-[#174b4b]" },
  {
    name: "Sports",
    query: "Sports",
    icon: ChartNoAxesColumnIncreasing,
    color: "bg-[#061111]",
  },
  { name: "Stand-up", query: "Stand-up", icon: Mic, color: "bg-[#174b4b]" },
  {
    name: "Workshops",
    query: "Workshop",
    icon: FlaskConical,
    color: "bg-[#061111]",
  },
  {
    name: "Festivals",
    query: "Festival",
    icon: PartyPopper,
    color: "bg-[#174b4b]",
  },
  {
    name: "Conferences",
    query: "Conference",
    icon: MessageSquare,
    color: "bg-[#061111]",
  },
];

export default function HeroSection() {
  const router = useRouter();
  const [featuredEvents, setFeaturedEvents] = useState<EventRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await getApprovedEventsAction({
        upcomingOnly: true,
        limit: 5,
      });
      if (!cancelled) {
        setFeaturedEvents(data);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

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
              Concerts, workshops, runs and festivals across Bangladesh, with a
              live count of every seat left.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const search = formData.get("search")?.toString().trim();
                if (search) {
                  router.push(`/events?search=${encodeURIComponent(search)}`);
                } else {
                  router.push("/events");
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

        {/* Featured Upcoming Events Swiper */}
        <div className="mb-12">
          {loading ? (
            <div className="flex min-h-[370px] items-center justify-center rounded-[22px] bg-[#174b4b] text-sm font-medium text-white/80">
              Loading upcoming events...
            </div>
          ) : featuredEvents.length === 0 ? (
            <div className="flex min-h-[260px] flex-col items-center justify-center rounded-[22px] bg-[#174b4b] p-8 text-center text-white">
              <h2 className="text-2xl font-bold">Upcoming events coming soon</h2>
              <p className="mt-2 text-sm text-white/80">
                Browse all events or create your own as an organizer.
              </p>
              <Link href="/events" className="mt-5">
                <Button className="rounded-xl bg-[#a8e12e] px-6 font-bold text-black hover:bg-[#96cf20]">
                  Browse events
                </Button>
              </Link>
            </div>
          ) : (
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={16}
              slidesPerView={1}
              autoplay={{ delay: 4500, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              className="overflow-hidden rounded-[22px]"
            >
              {featuredEvents.map((event) => {
                const totalTicks = 30;
                const soldRatio =
                  event.totalSeats > 0
                    ? event.soldSeats / event.totalSeats
                    : 0;
                const soldTicks = Math.round(soldRatio * totalTicks);
                const isSoldOut =
                  event.remainingSeats === 0 || event.status === "Sold out";

                return (
                  <SwiperSlide key={event._id}>
                    <div className="grid overflow-hidden rounded-[22px] bg-[#174b4b] md:grid-cols-[1fr_27%]">
                      {/* Event Banner Artwork */}
                      <div className="relative flex min-h-[370px] items-end overflow-hidden p-7 sm:min-h-[420px] sm:p-10 lg:min-h-[430px]">
                        {event.posterUrl && (
                          <img
                            src={event.posterUrl}
                            alt={event.name}
                            className="absolute inset-0 h-full w-full object-cover"
                          />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#061818]/90 via-[#061818]/45 to-transparent" />

                        {/* Event Badges */}
                        <div className="absolute left-7 top-7 z-10 flex gap-2 sm:left-10 sm:top-10">
                          <Badge className="rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#071313] hover:bg-white">
                            Upcoming
                          </Badge>

                          <Badge className="rounded-full bg-[#082f2f] px-4 py-1.5 text-sm font-bold text-white hover:bg-[#082f2f]">
                            {event.category}
                          </Badge>
                        </div>

                        {/* Event Details */}
                        <div className="relative z-10 max-w-[420px]">
                          <h2 className="mb-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[52px]">
                            {event.name}
                          </h2>

                          <p className="text-base leading-7 text-gray-100 sm:text-lg">
                            {event.date}, {event.starts}
                            <br />
                            {event.venue}, {event.city}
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
                            ৳{event.minPrice.toLocaleString()}
                          </h3>

                          {/* Available Seats */}
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <p className="text-base font-bold text-[#071313] sm:text-lg">
                              {isSoldOut
                                ? "Sold out"
                                : `${event.remainingSeats} seats left`}
                            </p>

                            <p className="text-sm text-gray-500 sm:text-base">
                              of {event.totalSeats}
                            </p>
                          </div>

                          {/* Seat Indicator */}
                          <div className="flex h-6 items-center gap-[3px] overflow-hidden">
                            {Array.from({ length: totalTicks }).map((_, i) => (
                              <div
                                key={i}
                                className={`h-5 min-w-[3px] flex-1 ${
                                  i >= soldTicks && !isSoldOut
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
                          href={`/events/${event._id}`}
                          className="mt-8 flex h-14 w-full items-center justify-center rounded-xl bg-[#a8e12e] text-base font-bold text-black transition-colors hover:bg-[#96cf20] sm:text-lg"
                        >
                          {isSoldOut ? "View event" : "Get tickets"}
                        </Link>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          )}
        </div>

        {/* Event Categories */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.name}
                href={`/events?category=${encodeURIComponent(category.query)}`}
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
