
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: 1,
    day: "7",
    month: "Jan",
    title: "Deadpan District",
    date: "Thu, 8:00 PM",
    venue: "Banani Playhouse, Dhaka",
    price: "৳600",
    left: "Only 9 left",
    type: "deadpan",
  },
  {
    id: 2,
    day: "9",
    month: "Jan",
    title: "First Pot: clay workshop",
    date: "Sat, 11:00 AM",
    venue: "Mati Studio, Dhanmondi, Dhaka",
    price: "৳1,800",
    left: "Only 4 left",
    type: "pot",
  },
  {
    id: 3,
    day: "15",
    month: "Jan",
    title: "Winter Frequencies",
    date: "Fri, 6:00 PM",
    venue: "Rabindra Sarobar, Dhaka",
    price: "৳1,200",
    left: "86 left",
    type: "winter",
  },
  {
    id: 4,
    day: "21",
    month: "Jan",
    title: "Lantern Gawwail Night",
    date: "Thu, 7:30 PM",
    venue: "Foy's Lake, Chattogram",
    price: "৳950",
    left: "Sold out",
    type: "lantern",
    soldOut: true,
  },
  {
    id: 5,
    day: "23",
    month: "Jan",
    title: "Dawn Run 10K",
    date: "Sat, 5:30 AM",
    venue: "Hatirjheel lakefront, Dhaka",
    price: "৳800",
    left: "212 left",
    type: "dawn",
  },
  {
    id: 6,
    day: "29",
    month: "Jan",
    title: "Short Reel Festival",
    date: "Fri, 3:00 PM",
    venue: "Shilpakala Academy, Dhaka",
    price: "৳300",
    left: "140 left",
    type: "reel",
  },
  {
    id: 7,
    day: "5",
    month: "Feb",
    title: "Pitha Utsab",
    date: "Fri, 10:00 AM",
    venue: "Surma riverside, Sylhet",
    price: "৳100",
    left: "1,120 left",
    type: "pitha",
  },
  {
    id: 8,
    day: "6",
    month: "Feb",
    title: "Builders Summit 2027",
    date: "Sat, 9:00 AM",
    venue: "ICCB, Kuril, Dhaka",
    price: "৳2,500",
    left: "430 left",
    type: "builders",
  },
];

// Poster artwork - no poster titles
function PosterArt({ type }: { type: string }) {
  return (
    <div
      className={`poster poster-${type} relative h-full w-full overflow-hidden`}
    >
      {type === "deadpan" && (
        <>
          <div className="mic-triangle" />
          <div className="mic-handle" />
          <div className="mic-head">
            <div className="mic-grid" />
          </div>
          <div className="mic-base" />
        </>
      )}

      {type === "pot" && (
        <>
          <div className="pot-shadow" />
          <div className="clay-pot">
            <div className="pot-line" />
            <div className="pot-line second" />
          </div>
        </>
      )}

      {type === "winter" && (
        <div className="winter-rings">
          <div />
          <div />
          <div />
          <div />
        </div>
      )}

      {type === "lantern" && (
        <>
          <div className="lantern-glow" />
          <div className="lantern lantern-one" />
          <div className="lantern lantern-two" />
          <div className="lantern lantern-three" />
        </>
      )}

      {type === "dawn" && (
        <>
          <div className="dawn-sun" />
          <div className="dawn-lines">
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
        </>
      )}

      {type === "reel" && (
        <>
          <div className="reel-beam" />
          <div className="reel-light" />
          <div className="reel-film">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} />
            ))}
          </div>
        </>
      )}

      {type === "pitha" && (
        <div className="pitha-plate">
          <div className="pitha-food">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} />
            ))}
          </div>
        </div>
      )}

      {type === "builders" && (
        <div className="builder-grid">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} />
          ))}
        </div>
      )}
    </div>
  );
}

// Event card
function EventCard({ event }: { event: (typeof events)[number] }) {
  const availability = event.left === "Sold out";

  return (
    <article className="min-w-0">
      {/* Poster */}
      <div className="relative aspect-[0.92/1] overflow-hidden rounded-xl">
        <PosterArt type={event.type} />

        {/* Date badge */}
        <div className="absolute left-2.5 top-0 z-10 flex h-9 w-8 flex-col items-center justify-center rounded-b-lg bg-white text-gray-950 shadow-sm">
          <span className="text-sm font-bold leading-4">
            {event.day}
          </span>
          <span className="text-[10px] font-semibold">
            {event.month}
          </span>
        </div>
      </div>

      {/* Event information */}
      <div className="mt-2.5 space-y-0.5">
        <h3 className="truncate text-sm font-bold tracking-tight text-[#101c1b] sm:text-base">
          {event.title}
        </h3>

        <p className="text-xs text-[#596563]">
          {event.date}
        </p>

        <p className="truncate text-xs text-[#596563]">
          {event.venue}
        </p>
      </div>

      {/* Booking section */}
      <div
        className={`mt-2.5 rounded-xl px-2.5 py-2 ${
          availability ? "bg-[#e9eeee]" : "bg-[#eef7d5]"
        }`}
      >
        {/* Availability indicator */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-1 gap-[3px] overflow-hidden">
            {Array.from({ length: 25 }).map((_, i) => (
              <span
                key={i}
                className={`h-2 w-[3px] shrink-0 rounded-sm ${
                  availability || i > 19
                    ? "bg-[#c5d1d0]"
                    : "bg-[#527d28]"
                }`}
              />
            ))}
          </div>

          <span className="shrink-0 text-[9px] font-bold text-gray-900 sm:text-[10px]">
            {event.left}
          </span>
        </div>

        <div className="my-1.5 border-t border-dashed border-[#ccd9bd]" />

        {/* Price and booking button */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] text-[#596563]">
              From
            </p>

            <p className="text-sm font-bold leading-4 text-[#101c1b]">
              {event.price}
            </p>
          </div>

          <Button
            size="sm"
            disabled={event.soldOut}
            className={`h-8 rounded-lg px-3 text-[11px] font-semibold ${
              event.soldOut
                ? "bg-[#e0e6e5] text-[#66716f] hover:bg-[#e0e6e5]"
                : "bg-[#104e4b] text-white hover:bg-[#0b3d3b]"
            }`}
          >
            {event.soldOut ? "Sold out" : "Book now"}
          </Button>
        </div>
      </div>
    </article>
  );
}

// Main section
export default function OnSaleNowSection() {
  return (
    <section className="w-full bg-[#f3f6f5] px-4 py-8 sm:px-6 md:px-8 lg:px-12 lg:py-10">
      <div className="mx-auto max-w-[1180px]">

        {/* Section heading */}
        <div className="mb-5 flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight text-[#101c1b] sm:text-3xl">
            On sale now
          </h1>

          <a
            href="#all-events"
            className="flex shrink-0 items-center gap-1 text-xs font-bold text-[#527d28] transition-colors hover:text-[#104e4b] sm:text-sm"
          >
            See all events
            <ArrowRight size={15} />
          </a>
        </div>

        {/* Responsive event grid */}
        <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

      </div>
    </section>
  );
}