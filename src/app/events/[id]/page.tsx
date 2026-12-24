"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Calendar, Clock, MapPin, Minus, Plus } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSession } from "@/lib/auth-client";
import {
  getApprovedEventByIdAction,
  type EventRecord,
} from "@/lib/actions/events";
import { checkExistingBookingAction } from "@/lib/actions/dashboard";

export default function EventDetailsPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session } = useSession();

  const [event, setEvent] = useState<EventRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTierId, setSelectedTierId] = useState<string>("");
  const [quantity, setQuantity] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [alreadyBooked, setAlreadyBooked] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  useEffect(() => {
    if (!params?.id) return;
    let cancelled = false;
    (async () => {
      setLoading(true);
      const data = await getApprovedEventByIdAction(params.id);
      if (!cancelled) {
        setEvent(data);
        if (data?.tiers?.length) {
          setSelectedTierId(data.tiers[0].id);
        }
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [params?.id]);

  useEffect(() => {
    if (!params?.id || !session?.user?.email) {
      setAlreadyBooked(false);
      return;
    }
    let cancelled = false;
    (async () => {
      const check = await checkExistingBookingAction(
        params.id,
        session.user.email
      );
      if (!cancelled) {
        setAlreadyBooked(Boolean(check.booked));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [params?.id, session?.user?.email]);

  const selectedTier =
    event?.tiers.find((t) => t.id === selectedTierId) || event?.tiers[0];
  const tierRemaining = selectedTier
    ? Math.max(0, (Number(selectedTier.seats) || 0) - (Number(selectedTier.sold) || 0))
    : 0;
  const maxQty = Math.min(6, Math.max(1, tierRemaining));
  const safeQty = Math.min(quantity, maxQty);

  const subtotal = selectedTier ? (Number(selectedTier.price) || 0) * safeQty : 0;
  const serviceFee = Math.round(subtotal * 0.02);
  const total = subtotal + serviceFee;

  const handleBook = async () => {
    if (!event || !selectedTier) return;
    if (!session?.user) {
      router.push(`/login?callbackUrl=${encodeURIComponent(`/events/${event._id}`)}`);
      return;
    }
    if (alreadyBooked) return;

    setBookingError(null);
    setBookingLoading(true);

    try {
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventId: event._id,
          tierId: selectedTier.id,
          quantity: safeQty,
          attendeeName: session.user.name || "Attendee",
          attendeeEmail: session.user.email || "",
        }),
      });

      const data = await res.json();
      if (!res.ok || !data?.url) {
        if (res.status === 409) {
          setAlreadyBooked(true);
        }
        setBookingError(data?.error || "Could not start Stripe checkout.");
        return;
      }

      window.location.href = data.url;
    } catch {
      setBookingError("Could not connect to payment gateway.");
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAFA]">
      <Navbar />

      <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-7 sm:px-8">
        {loading ? (
          <div className="rounded-2xl border border-[#E5ECEC] bg-white p-12 text-center text-sm text-[#5F7373]">
            Loading event details...
          </div>
        ) : !event ? (
          <div className="rounded-2xl border border-[#E5ECEC] bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#071414]">
              Event not found or not yet approved
            </p>
            <Link
              href="/events"
              className="mt-3 inline-block text-sm font-semibold text-[#12494B] underline"
            >
              Back to Events
            </Link>
          </div>
        ) : (
          <>
            {/* BREADCRUMB */}
            <div className="flex items-center gap-2 text-xs text-[#5F7373]">
              <Link
                href="/events"
                className="font-medium text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
              >
                Events
              </Link>
              <span>/</span>
              <span className="truncate text-[#5F7373]">{event.name}</span>
            </div>

            {/* HERO POSTER BANNER */}
            <div className="mt-4 h-56 w-full overflow-hidden rounded-2xl bg-[#0D2627] sm:h-72 md:h-80">
              {event.posterUrl ? (
                <img
                  src={event.posterUrl}
                  alt={event.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#12494B] text-2xl font-bold text-white">
                  {event.name}
                </div>
              )}
            </div>

            {/* MAIN 2-COLUMN CONTENT */}
            <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_360px]">
              {/* LEFT DETAILS */}
              <div>
                <p className="text-xs font-semibold text-[#4E6D13]">
                  {event.category} by {event.organizerName}
                </p>
                <h1 className="mt-1 text-3xl font-bold tracking-tight text-[#071414] sm:text-4xl">
                  {event.name}
                </h1>

                {/* 3 INFO CARDS */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="flex items-start gap-3 rounded-xl border border-[#E5ECEC] bg-white p-3.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF5D9] text-[#4E6D13]">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#071414]">
                        {event.date}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5F7373]">
                        Starts {event.starts}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-[#E5ECEC] bg-white p-3.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF5D9] text-[#4E6D13]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#071414]">
                        {event.venue}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5F7373]">
                        {event.city}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-[#E5ECEC] bg-white p-3.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EDF5D9] text-[#4E6D13]">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-[#071414]">
                        Gates open {event.starts}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#5F7373]">
                        Arrive 15 mins early
                      </p>
                    </div>
                  </div>
                </div>

                {/* ABOUT */}
                <section className="mt-7">
                  <h2 className="text-lg font-bold text-[#071414]">
                    About the event
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#425555]">
                    {event.description ||
                      "Join us for an unforgettable live experience."}
                  </p>
                </section>

                {/* REFUNDS */}
                <section className="mt-7">
                  <h2 className="text-lg font-bold text-[#071414]">Refunds</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#425555]">
                    Cancel up to 72 hours before the event for a full refund to
                    the same card. Cancelled seats go straight back on sale.
                  </p>
                </section>
              </div>

              {/* RIGHT TICKET SELECTOR */}
              <aside className="rounded-2xl border border-[#E5ECEC] bg-white p-5">
                <h2 className="text-base font-bold text-[#071414]">
                  Choose tickets
                </h2>

                <div className="mt-4 space-y-2.5">
                  {event.tiers.map((tier) => {
                    const left = Math.max(
                      0,
                      (Number(tier.seats) || 0) - (Number(tier.sold) || 0)
                    );
                    const isSelected = selectedTier?.id === tier.id;

                    return (
                      <button
                        key={tier.id}
                        type="button"
                        disabled={left === 0}
                        onClick={() => {
                          setSelectedTierId(tier.id);
                          setQuantity(1);
                        }}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-50",
                          isSelected
                            ? "border-[#12494B] bg-[#EDF5D9]/60"
                            : "border-[#E5ECEC] bg-white hover:bg-[#FAFDFD]"
                        )}
                      >
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[#12494B]">
                            {isSelected && (
                              <span className="h-2 w-2 rounded-full bg-[#12494B]" />
                            )}
                          </span>
                          <div>
                            <p className="text-sm font-bold text-[#071414]">
                              {tier.name}
                            </p>
                            {tier.description && (
                              <p className="mt-0.5 text-xs text-[#5F7373]">
                                {tier.description}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="shrink-0 text-right">
                          <p className="text-sm font-bold text-[#071414]">
                            ৳{Number(tier.price).toLocaleString()}
                          </p>
                          <p className="text-[11px] text-[#5F7373]">
                            {left} left
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* QUANTITY */}
                <div className="mt-5 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-[#071414]">
                      How many?
                    </p>
                    <p className="text-xs text-[#6B7F7F]">
                      Up to 6 per booking
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={safeQty <= 1}
                      aria-label="Decrease quantity"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#D5E0E0] bg-white text-[#071414] hover:bg-gray-50 disabled:opacity-40"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-4 text-center text-sm font-bold text-[#071414]">
                      {safeQty}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.min(maxQty, q + 1))
                      }
                      disabled={safeQty >= maxQty}
                      aria-label="Increase quantity"
                      className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#D5E0E0] bg-white text-[#071414] hover:bg-gray-50 disabled:opacity-40"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* SUMMARY */}
                <div className="mt-5 space-y-2 border-t border-dashed border-[#D5E0E0] pt-4 text-xs">
                  <div className="flex items-center justify-between text-[#3E5252]">
                    <span>
                      {safeQty} × {selectedTier?.name || "Ticket"}
                    </span>
                    <span className="font-semibold text-[#071414]">
                      ৳{subtotal.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#5F7373]">
                    <span>Service fee</span>
                    <span>৳{serviceFee.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 text-sm font-bold text-[#071414]">
                    <span>Total</span>
                    <span className="text-xl">৳{total.toLocaleString()}</span>
                  </div>
                </div>

                {bookingError && (
                  <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {bookingError}
                  </p>
                )}

                {alreadyBooked && (
                  <p className="mt-3 rounded-lg border border-[#D4E8A8] bg-[#EDF5D9] px-3 py-2 text-xs font-medium text-[#4E6D13]">
                    You have already purchased a ticket for this event.{" "}
                    <Link
                      href="/attendee/tickets"
                      className="font-bold underline"
                    >
                      View my tickets
                    </Link>
                  </p>
                )}

                <Button
                  type="button"
                  disabled={tierRemaining === 0 || bookingLoading || alreadyBooked}
                  onClick={handleBook}
                  className="mt-4 h-11 w-full rounded-xl bg-[#A9DF32] text-sm font-semibold text-[#071414] hover:bg-[#98CE25] disabled:opacity-50"
                >
                  {alreadyBooked
                    ? "Already booked"
                    : bookingLoading
                      ? "Redirecting to Stripe..."
                      : tierRemaining === 0
                        ? "Sold out"
                        : "Continue to payment"}
                </Button>

                <p className="mt-2.5 text-center text-[11px] text-[#6B7F7F]">
                  {Math.max(0, event.remainingSeats - safeQty)} of{" "}
                  {event.totalSeats} seats stay open after your booking
                </p>
              </aside>
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}