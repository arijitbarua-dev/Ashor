"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Download, Ticket } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import type { BookingRecord } from "@/lib/actions/dashboard";

type ConfirmResult = {
  ok: boolean;
  booking?: BookingRecord;
  error?: string;
};

const sessionConfirmCache = new Map<string, Promise<ConfirmResult>>();

function confirmStripeSessionOnce(sessionId: string): Promise<ConfirmResult> {
  const existing = sessionConfirmCache.get(sessionId);
  if (existing) return existing;

  const promise: Promise<ConfirmResult> = fetch(
    `/api/checkout_sessions?session_id=${encodeURIComponent(sessionId)}`,
    { cache: "no-store" }
  )
    .then(async (res): Promise<ConfirmResult> => {
      const data = await res.json();
      if (!res.ok || !data?.booking) {
        return {
          ok: false,
          error: data?.error || "Could not verify your payment.",
        };
      }
      return { ok: true, booking: data.booking as BookingRecord };
    })
    .catch((): ConfirmResult => ({
      ok: false,
      error: "Could not verify your payment.",
    }));

  sessionConfirmCache.set(sessionId, promise);
  return promise;
}

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  const [booking, setBooking] = useState<BookingRecord | null>(null);
  const [loading, setLoading] = useState(Boolean(sessionId));
  const [error, setError] = useState<string | null>(
    sessionId ? null : "Missing Stripe session ID."
  );

  useEffect(() => {
    if (!sessionId) return;
    let cancelled = false;

    (async () => {
      setLoading(true);
      const result = await confirmStripeSessionOnce(sessionId);
      if (cancelled) return;
      if (!result.ok || !result.booking) {
        setError(result.error || "Could not verify your payment.");
      } else {
        setBooking(result.booking);
      }
      setLoading(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  const handleDownloadReceipt = () => {
    if (!booking) return;
    const lines = [
      "ASHOR — PAYMENT RECEIPT",
      "====================================",
      `Booking ID:   ${booking.code}`,
      `Ticket Code:  ${booking.ticketCode}`,
      `Status:       ${booking.status}`,
      `Attendee:     ${booking.attendeeName} (${booking.attendeeEmail})`,
      `Event:        ${booking.eventName}`,
      booking.eventDate ? `Date:         ${booking.eventDate} ${booking.eventStarts || ""}` : "",
      booking.eventVenue ? `Venue:        ${booking.eventVenue}, ${booking.eventCity || ""}` : "",
      `Tickets:      ${booking.ticketsLabel}`,
      `Total Paid:   BDT ${booking.total.toLocaleString()}`,
      "====================================",
      "Thank you for booking with Ashor.",
    ]
      .filter(Boolean)
      .join("\n");

    const blob = new Blob([lines], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `ashor-receipt-${booking.code}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-8">
      <div className="w-full max-w-lg rounded-2xl border border-[#E5ECEC] bg-white p-6 shadow-xs sm:p-8">
        {/* BRAND LOGO */}
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/logo.jpg"
            alt="Ashor logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-md object-contain"
          />
          <span className="text-lg font-bold tracking-tight text-[#071414]">
            ashor
          </span>
        </div>

        {loading ? (
          <div className="py-10 text-center">
            <p className="text-sm font-medium text-[#5F7373]">
              Confirming your Stripe payment and reserving your seats...
            </p>
          </div>
        ) : error ? (
          <div className="mt-6 space-y-4">
            <h1 className="text-2xl font-bold text-[#071414]">
              Payment verification issue
            </h1>
            <p className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700">
              {error}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/attendee/tickets">
                <Button className="h-10 rounded-lg bg-[#12494B] px-5 text-sm font-semibold text-white hover:bg-[#0D3739]">
                  Go to my tickets
                </Button>
              </Link>
              <Link href="/events">
                <Button
                  variant="outline"
                  className="h-10 rounded-lg border-[#D5E0E0] px-5 text-sm font-semibold text-[#071414]"
                >
                  Browse events
                </Button>
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EDF5D9] text-[#4E6D13]">
              <CheckCircle2 className="h-6 w-6" />
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
              Payment successful
            </h1>
            <p className="mt-1.5 text-sm text-[#5F7373]">
              Your payment has been received and your booking is now waiting for
              organizer approval.
            </p>

            {booking && (
              <div className="mt-6 space-y-2.5 rounded-xl border border-[#E5ECEC] bg-[#F7FAFA] p-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#5F7373]">Booking ID</span>
                  <span className="font-bold text-[#071414]">
                    {booking.code}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5F7373]">Ticket code</span>
                  <span className="font-mono font-bold text-[#12494B]">
                    {booking.ticketCode}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[#5F7373]">Event</span>
                  <span className="truncate font-semibold text-[#071414]">
                    {booking.eventName}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#5F7373]">Tickets</span>
                  <span className="font-medium text-[#071414]">
                    {booking.ticketsLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-[#E5ECEC] pt-2.5">
                  <span className="font-semibold text-[#071414]">
                    Total paid
                  </span>
                  <span className="text-base font-bold text-[#071414]">
                    ৳{booking.total.toLocaleString()}
                  </span>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/attendee/tickets" className="flex-1">
                <Button
                  type="button"
                  className="h-11 w-full gap-2 rounded-xl bg-[#12494B] text-sm font-semibold text-white hover:bg-[#0D3739]"
                >
                  <Ticket className="h-4 w-4" />
                  Go to my tickets
                </Button>
              </Link>

              <Button
                type="button"
                variant="outline"
                disabled={!booking}
                onClick={handleDownloadReceipt}
                className="h-11 flex-1 gap-2 rounded-xl border-[#D5E0E0] bg-white text-sm font-semibold text-[#071414] hover:bg-gray-50"
              >
                <Download className="h-4 w-4" />
                Download receipt
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function Success() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAFA]">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex flex-1 items-center justify-center px-4 py-12">
            <p className="text-sm text-[#5F7373]">Loading receipt...</p>
          </main>
        }
      >
        <PaymentSuccessContent />
      </Suspense>
      <Footer />
    </div>
  );
}
