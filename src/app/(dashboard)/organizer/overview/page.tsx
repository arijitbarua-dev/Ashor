"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { KpiCard, StatusPill } from "@/app/components/dashboard/overview-shared";
import { cn } from "@/lib/utils";
import { useSession } from "@/lib/auth-client";
import {
  getOrganizerOverviewAction,
  updateBookingStatusAction,
  type OrganizerOverviewData,
} from "@/lib/actions/dashboard";

export default function OrganizerOverviewPage() {
  const { data: session } = useSession();
  const [data, setData] = useState<OrganizerOverviewData | null>(null);
  const [loading, setLoading] = useState(true);

  const organizerTitle = session?.user?.name || "Organizer";

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await getOrganizerOverviewAction(
        session?.user?.email || undefined
      );
      if (!cancelled) {
        setData(res);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [session?.user?.email]);

  const handleBookingDecision = async (
    id: string,
    nextStatus: "Approved" | "Cancelled"
  ) => {
    const res = await updateBookingStatusAction(id, nextStatus);
    if (res.error || !data) return;
    setData({
      ...data,
      bookingsToApprove: data.bookingsToApprove.filter((b) => b._id !== id),
      stats: {
        ...data.stats,
        waitingCount: Math.max(0, data.stats.waitingCount - 1),
      },
    });
  };

  const stats = data?.stats;
  const dailySales = data?.dailySales ?? [];
  const maxDailyCount = dailySales.length
    ? Math.max(...dailySales.map((d) => d.count), 1)
    : 1;
  const seatsByEvent = data?.seatsByEvent ?? [];
  const bookingsToApprove = data?.bookingsToApprove ?? [];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
            {organizerTitle}
          </h1>
          <p className="mt-1 text-sm text-[#5F7373]">
            Sales and bookings for your events only.
          </p>
        </div>

        <Link href="/organizer/create-event">
          <Button
            type="button"
            className="h-10 gap-1.5 rounded-lg bg-[#A9DF32] px-4 text-sm font-semibold text-[#071414] hover:bg-[#98CE25]"
          >
            <Plus className="h-4 w-4" />
            Create event
          </Button>
        </Link>
      </div>

      {/* KPI CARDS */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Ticket revenue"
          value={
            loading
              ? "..."
              : `৳${(stats?.ticketRevenue ?? 0).toLocaleString()}`
          }
          subtext={`Across ${stats?.liveEventsCount ?? 0} live events`}
        />
        <KpiCard
          label="Tickets sold"
          value={loading ? "..." : (stats?.ticketsSold ?? 0).toLocaleString()}
          subtext="Total across your events"
        />
        <KpiCard
          label="Seats still open"
          value={loading ? "..." : (stats?.seatsOpen ?? 0).toLocaleString()}
          subtext={`Out of ${(stats?.totalSeats ?? 0).toLocaleString()}`}
        />
        <KpiCard
          label="Waiting for you"
          value={loading ? "..." : String(stats?.waitingCount ?? 0)}
          subtext="Paid bookings to approve"
        />
      </div>

      {/* CHARTS ROW */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* TICKETS SOLD PER DAY */}
        <div className="rounded-xl border border-[#E5ECEC] bg-white p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#071414]">
              Tickets sold per day
            </h2>
            <span className="text-xs font-medium text-[#6B7F7F]">
              Recent bookings
            </span>
          </div>

          {dailySales.length === 0 ? (
            <div className="mt-5 flex h-52 items-center justify-center border-b border-[#E5ECEC] text-sm text-[#6B7F7F]">
              {loading ? "Loading sales..." : "No ticket sales yet."}
            </div>
          ) : (
            <>
              <div className="mt-5 flex h-52 items-end gap-1.5 border-b border-[#E5ECEC] pt-6 sm:gap-2">
                {dailySales.map((item) => {
                  const heightPct = Math.round(
                    (item.count / maxDailyCount) * 100
                  );
                  return (
                    <div
                      key={item.day}
                      className="flex h-full flex-1 flex-col items-center justify-end"
                    >
                      <span className="mb-1 text-[11px] font-bold text-[#071414]">
                        {item.count}
                      </span>
                      <div
                        style={{ height: `${Math.max(heightPct, 16)}%` }}
                        className="w-full max-w-[40px] rounded-t bg-[#12494B] transition-all"
                        title={`${item.day}: ${item.count} tickets`}
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5 flex gap-1.5 sm:gap-2">
                {dailySales.map((item) => (
                  <span
                    key={item.day}
                    className="flex-1 text-center text-[10px] text-[#6B7F7F] sm:text-[11px]"
                  >
                    {item.day}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        {/* SEATS BY EVENT */}
        <div className="rounded-xl border border-[#E5ECEC] bg-white p-5">
          <h2 className="text-base font-semibold text-[#071414]">
            Seats by event
          </h2>

          <div className="mt-5 space-y-5">
            {seatsByEvent.length === 0 ? (
              <p className="text-sm text-[#6B7F7F]">
                {loading ? "Loading events..." : "No events created yet."}
              </p>
            ) : (
              seatsByEvent.map((item) => {
                const totalTicks = 30;
                const soldRatio =
                  item.totalSeats > 0 ? item.soldSeats / item.totalSeats : 0;
                const soldTicks = Math.round(soldRatio * totalTicks);
                const statusLabel =
                  item.remainingSeats === 0
                    ? "Sold out"
                    : `${item.remainingSeats} left`;

                return (
                  <div key={item.id}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="truncate font-semibold text-[#071414]">
                        {item.event}
                      </span>
                      <span className="shrink-0 text-[#5F7373]">
                        {statusLabel}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center gap-[3px]">
                      {Array.from({ length: totalTicks }).map((_, idx) => {
                        const isRemaining = idx >= soldTicks;
                        return (
                          <span
                            key={idx}
                            className={cn(
                              "h-3.5 flex-1 rounded-[1px]",
                              isRemaining ? "bg-[#6B8E23]" : "bg-[#D9E2E2]"
                            )}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* BOOKINGS TO APPROVE TABLE */}
      <div className="mt-5 rounded-xl border border-[#E5ECEC] bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#071414]">
            Bookings to approve
          </h2>
          <Link
            href="/organizer/bookings"
            className="text-xs font-semibold text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
          >
            All bookings
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
                <th className="px-4 py-3 font-medium">Attendee</th>
                <th className="px-4 py-3 font-medium">Event</th>
                <th className="px-4 py-3 font-medium">Tickets</th>
                <th className="px-4 py-3 font-medium">Total</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5ECEC] text-sm">
              {bookingsToApprove.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-sm text-[#6B7F7F]"
                  >
                    {loading
                      ? "Loading bookings..."
                      : "No paid bookings waiting for approval."}
                  </td>
                </tr>
              ) : (
                bookingsToApprove.map((booking) => (
                  <tr key={booking._id} className="bg-white hover:bg-[#FAFDFD]">
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-[#071414]">
                        {booking.attendeeName}
                      </p>
                      <p className="text-xs text-[#6B7F7F]">{booking.code}</p>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                      {booking.eventName}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                      {booking.ticketsLabel}
                    </td>
                    <td className="px-4 py-3.5 text-sm font-semibold text-[#071414]">
                      ৳{booking.total.toLocaleString()}
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusPill status={booking.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() =>
                            handleBookingDecision(booking._id, "Approved")
                          }
                          className="h-8 rounded-lg bg-[#12494B] px-3.5 text-xs font-semibold text-white hover:bg-[#0D3739]"
                        >
                          Approve
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            handleBookingDecision(booking._id, "Cancelled")
                          }
                          className="h-8 rounded-lg border-[#E8B4B4] bg-white px-3.5 text-xs font-semibold text-[#C24141] hover:bg-red-50"
                        >
                          Cancel
                        </Button>
                      </div>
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
