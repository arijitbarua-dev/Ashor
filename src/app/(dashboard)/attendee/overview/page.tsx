"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import { Button } from "@/components/ui/button";
import {
  KpiCard,
  StatusPill,
} from "@/app/components/dashboard/overview-shared";
import { useSession } from "@/lib/auth-client";
import {
  getAttendeeOverviewAction,
  type AttendeeOverviewData,
} from "@/lib/actions/dashboard";

export default function AttendeeOverviewPage() {
  const { data: session } = useSession();
  const [data, setData] = useState<AttendeeOverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  const firstName =
    session?.user?.name?.trim().split(/\s+/)[0] || "there";

  useEffect(() => {
    if (!session?.user?.email) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await getAttendeeOverviewAction(session.user.email);
      if (!cancelled) {
        setData(res);
        setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [session?.user?.email]);

  const stats = data?.stats;
  const featured = data?.featuredBooking;
  const recentBookings = data?.recentBookings ?? [];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
            Hi {firstName}
          </h1>
          <p className="mt-1 text-sm text-[#5F7373]">
            Here is what you have booked.
          </p>
        </div>

        <Link href="/events">
          <Button
            type="button"
            className="h-10 gap-2 rounded-lg bg-[#020D0C] px-4 text-sm font-semibold text-white hover:bg-[#12494B]"
          >
            <Search className="h-4 w-4" />
            Find events
          </Button>
        </Link>
      </div>

      {/* KPI CARDS */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard
          label="Upcoming bookings"
          value={loading ? "..." : String(stats?.upcomingBookingsCount ?? 0)}
          subtext={`${stats?.totalTickets ?? 0} tickets in total`}
        />
        <KpiCard
          label="Spent on tickets"
          value={
            loading ? "..." : `৳${(stats?.totalSpent ?? 0).toLocaleString()}`
          }
          subtext="Refunds not counted"
        />
        <KpiCard
          label="Events attended"
          value={loading ? "..." : String(stats?.eventsAttendedCount ?? 0)}
          subtext="Checked in at the gate"
        />
      </div>

      {/* FEATURED NEXT EVENT TICKET CARD */}
      {featured ? (
        <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E5ECEC] bg-white md:grid-cols-[210px_1fr_auto]">
          {/* ARTWORK PANEL */}
          <div className="flex flex-col items-center justify-center overflow-hidden bg-[#B7D6EC]">
            {featured.posterUrl ? (
              <img
                src={featured.posterUrl}
                alt={featured.eventName}
                className="h-full min-h-[160px] w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[160px] w-full items-center justify-center bg-[#12494B] p-4 text-center text-base font-bold text-white">
                {featured.eventName}
              </div>
            )}
          </div>

          {/* EVENT DETAILS */}
          <div className="flex flex-col justify-between p-6">
            <div>
              <p className="text-xs font-semibold text-[#5B7A1B]">
                Your next event • {featured.ticketsLabel}
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight text-[#071414] sm:text-2xl">
                {featured.eventName}
              </h2>
              <p className="mt-2 text-sm text-[#4A5D5D]">
                {featured.eventDate || "Date TBA"}
                {featured.eventStarts ? `, ${featured.eventStarts}` : ""}
              </p>
              <p className="text-sm text-[#5F7373]">
                {featured.eventVenue || "Venue TBA"}
                {featured.eventCity ? `, ${featured.eventCity}` : ""}
              </p>
            </div>

            <div className="mt-5">
              <StatusPill status={featured.status} />
            </div>
          </div>

          {/* QR CODE PANEL */}
          <div className="flex flex-col items-center justify-center gap-3 border-t border-dashed border-[#D5E0E0] px-8 py-6 md:border-t-0 md:border-l">
            <QRCodeSVG
              value={`${featured.code}-${featured.ticketCode}`}
              size={96}
              fgColor="#071414"
            />
            <Link href={`/attendee/tickets/${featured._id}`}>
              <Button
                type="button"
                className="h-9 rounded-lg bg-[#12494B] px-5 text-xs font-semibold text-white hover:bg-[#0D3739]"
              >
                Open ticket
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-5 rounded-xl border border-[#E5ECEC] bg-white p-8 text-center">
          <p className="text-sm font-semibold text-[#071414]">
            {loading
              ? "Loading your bookings..."
              : "You haven't booked any events yet."}
          </p>
          {!loading && (
            <Link href="/events" className="mt-3 inline-block">
              <Button className="h-9 rounded-lg bg-[#12494B] px-4 text-xs font-semibold text-white hover:bg-[#0D3739]">
                Explore upcoming events
              </Button>
            </Link>
          )}
        </div>
      )}

      {/* RECENT BOOKINGS */}
      <div className="mt-5 rounded-xl border border-[#E5ECEC] bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#071414]">
            Recent bookings
          </h2>
          <Link
            href="/attendee/tickets"
            className="text-xs font-semibold text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
          >
            See all
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
                <th className="px-4 py-3 font-medium">Event</th>
                <th className="px-4 py-3 font-medium">Tickets</th>
                <th className="px-4 py-3 font-medium">Payment</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5ECEC] text-sm">
              {recentBookings.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-[#6B7F7F]"
                  >
                    {loading ? "Loading bookings..." : "No bookings yet."}
                  </td>
                </tr>
              ) : (
                recentBookings.map((booking) => (
                  <tr
                    key={booking._id}
                    className="bg-white hover:bg-[#FAFDFD]"
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {booking.posterUrl ? (
                          <img
                            src={booking.posterUrl}
                            alt={booking.eventName}
                            className="h-10 w-10 shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="h-10 w-10 shrink-0 rounded-lg bg-[#EDF5D9]" />
                        )}
                        <div>
                          <p className="font-semibold text-[#071414]">
                            {booking.eventName}
                          </p>
                          <p className="text-xs text-[#6B7F7F]">
                            {booking.eventDate || "Date TBA"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-medium text-[#071414]">
                        {booking.ticketsLabel}
                      </p>
                      <p className="text-xs text-[#6B7F7F]">{booking.code}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#071414]">
                        ৳{booking.total.toLocaleString()}
                      </p>
                      <p className="text-xs text-[#6B7F7F]">
                        {booking.status === "Pending"
                          ? "Not paid yet"
                          : "Paid by card"}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusPill status={booking.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <Link href={`/attendee/tickets/${booking._id}`}>
                        {booking.status === "Approved" ? (
                          <Button
                            type="button"
                            size="sm"
                            className="h-8 rounded-lg bg-[#12494B] px-4 text-xs font-semibold text-white hover:bg-[#0D3739]"
                          >
                            Open ticket
                          </Button>
                        ) : (
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="h-8 rounded-lg border-[#D5E0E0] bg-white px-4 text-xs font-semibold text-[#071414] hover:bg-gray-50"
                          >
                            View
                          </Button>
                        )}
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
