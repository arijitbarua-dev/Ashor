"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  KpiCard,
  StatusPill,
} from "@/app/components/dashboard/overview-shared";
import {
  getAdminOverviewAction,
  type AdminOverviewData,
} from "@/lib/actions/dashboard";
import { updateEventAction } from "@/lib/actions/events";

export default function AdminOverviewPage() {
  const [data, setData] = useState<AdminOverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [exported, setExported] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await getAdminOverviewAction();
      if (!cancelled) {
        setData(res);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleDecision = async (id: string, nextStatus: "Live" | "Rejected") => {
    const res = await updateEventAction(id, { status: nextStatus });
    if (res.error || !data) return;

    setData({
      ...data,
      reviewEvents: data.reviewEvents.filter((ev) => ev._id !== id),
      stats: {
        ...data.stats,
        eventsToReviewCount: Math.max(0, data.stats.eventsToReviewCount - 1),
      },
    });
  };

  const handleExportReport = () => {
    const monthly = data?.monthlyPayments ?? [];
    const csvRows = [
      ["Month", "Payments (BDT)"],
      ...monthly.map((m) => [m.month, String(m.amount)]),
    ];
    const csv = csvRows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ashor-platform-report.csv";
    link.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  const stats = data?.stats;
  const monthlyPayments = data?.monthlyPayments ?? [];
  const maxMonthlyAmount = monthlyPayments.length
    ? Math.max(...monthlyPayments.map((item) => item.amount), 1)
    : 1;
  const categoryTickets = data?.categoryTickets ?? [];
  const maxCategoryCount = categoryTickets.length
    ? Math.max(...categoryTickets.map((item) => item.count), 1)
    : 1;
  const reviewEvents = data?.reviewEvents ?? [];

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
            Platform overview
          </h1>
          <p className="mt-1 text-sm text-[#5F7373]">
            Everything on Ashor, across all organizers.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleExportReport}
          className="h-10 w-fit gap-2 rounded-lg border-[#D5E0E0] bg-white px-4 text-sm font-semibold text-[#071414] hover:bg-gray-50"
        >
          <Download className="h-4 w-4" />
          {exported ? "Exported" : "Export report"}
        </Button>
      </div>

      {/* KPI CARDS */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Payments received"
          value={
            loading
              ? "..."
              : `৳${(stats?.paymentsReceived ?? 0).toLocaleString()}`
          }
          subtext={`${stats?.totalBookings ?? 0} total bookings`}
        />
        <KpiCard
          label="Tickets sold"
          value={loading ? "..." : (stats?.ticketsSold ?? 0).toLocaleString()}
          subtext={`Across ${stats?.totalEvents ?? 0} events`}
        />
        <KpiCard
          label="Users"
          value={loading ? "..." : (stats?.totalUsers ?? 0).toLocaleString()}
          subtext={`${stats?.attendeesCount ?? 0} attendees, ${stats?.organizersCount ?? 0} organizers, ${stats?.adminsCount ?? 0} admins`}
        />
        <KpiCard
          label="Events to review"
          value={loading ? "..." : String(stats?.eventsToReviewCount ?? 0)}
          subtext="Pending admin approval"
        />
      </div>

      {/* CHARTS ROW */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* PAYMENTS BY MONTH */}
        <div className="rounded-xl border border-[#E5ECEC] bg-white p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-[#071414]">
              Payments by month
            </h2>
            <span className="text-xs font-medium text-[#6B7F7F]">Live</span>
          </div>

          {monthlyPayments.length === 0 ? (
            <div className="mt-6 flex h-52 items-center justify-center border-b border-[#E5ECEC] text-sm text-[#6B7F7F]">
              {loading ? "Loading payments..." : "No completed payments yet."}
            </div>
          ) : (
            <>
              <div className="mt-6 flex h-52 items-end justify-between gap-3 border-b border-[#E5ECEC] px-2 pt-6 sm:gap-6 sm:px-6">
                {monthlyPayments.map((item) => {
                  const heightPct = Math.round(
                    (item.amount / maxMonthlyAmount) * 100
                  );
                  return (
                    <div
                      key={item.month}
                      className="flex h-full flex-1 flex-col items-center justify-end"
                    >
                      <span className="mb-1.5 text-[11px] font-semibold text-[#071414] sm:text-xs">
                        ৳{item.amount.toLocaleString()}
                      </span>
                      <div
                        style={{ height: `${Math.max(heightPct, 14)}%` }}
                        className="w-full max-w-[44px] rounded-t-md bg-[#12494B] transition-all"
                      />
                    </div>
                  );
                })}
              </div>

              <div className="mt-2.5 flex justify-between gap-3 px-2 sm:gap-6 sm:px-6">
                {monthlyPayments.map((item) => (
                  <span
                    key={item.month}
                    className="flex-1 text-center text-xs text-[#6B7F7F]"
                  >
                    {item.month}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>

        {/* TICKETS SOLD BY CATEGORY */}
        <div className="rounded-xl border border-[#E5ECEC] bg-white p-5">
          <h2 className="text-base font-semibold text-[#071414]">
            Tickets sold by category
          </h2>

          <div className="mt-5 space-y-4">
            {categoryTickets.length === 0 ? (
              <p className="text-sm text-[#6B7F7F]">
                {loading ? "Loading categories..." : "No event data yet."}
              </p>
            ) : (
              categoryTickets.map((item) => {
                const widthPct = Math.round(
                  (item.count / maxCategoryCount) * 100
                );
                return (
                  <div key={item.category}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#071414]">
                        {item.category}
                      </span>
                      <span className="font-semibold text-[#071414]">
                        {item.count.toLocaleString()}
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EEF3F3]">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className="h-full rounded-full bg-[#12494B]"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* EVENTS TO REVIEW TABLE */}
      <div className="mt-5 rounded-xl border border-[#E5ECEC] bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-[#071414]">
            Events to review
          </h2>
          <Link
            href="/admin/events"
            className="text-xs font-semibold text-[#12494B] underline underline-offset-2 hover:text-[#071414]"
          >
            All events
          </Link>
        </div>

        <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC]">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
                <th className="px-4 py-3 font-medium">Event</th>
                <th className="px-4 py-3 font-medium">Date and city</th>
                <th className="px-4 py-3 font-medium">Seats</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 text-right font-medium" />
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5ECEC] text-sm">
              {reviewEvents.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-sm text-[#6B7F7F]"
                  >
                    {loading
                      ? "Loading events..."
                      : "No events waiting for review."}
                  </td>
                </tr>
              ) : (
                reviewEvents.map((event) => (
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
                    <td className="px-4 py-3.5">
                      <StatusPill status="In review" />
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => handleDecision(event._id, "Live")}
                          className="h-8 rounded-lg bg-[#12494B] px-3.5 text-xs font-semibold text-white hover:bg-[#0D3739]"
                        >
                          Approve
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handleDecision(event._id, "Rejected")}
                          className="h-8 rounded-lg border-[#E8B4B4] bg-white px-3.5 text-xs font-semibold text-[#C24141] hover:bg-red-50"
                        >
                          Reject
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
