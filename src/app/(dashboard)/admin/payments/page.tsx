"use client";

import { useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Search,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KpiCard, StatusPill } from "@/app/components/dashboard/overview-shared";
import { cn } from "@/lib/utils";

type StripeStatus = "Succeeded" | "Failed" | "Incomplete" | "Refunded";
type BookingStatus = "Paid" | "Cancelled" | "Approved" | "Pending";

interface PaymentRow {
  bookingCode: string;
  paymentId: string;
  attendee: string;
  event: string;
  date: string;
  amount: string;
  stripeStatus: StripeStatus;
  bookingStatus: BookingStatus;
}

const PAYMENTS: PaymentRow[] = [
  {
    bookingCode: "ASH-20419",
    paymentId: "pi_3QxN...8fT2",
    attendee: "Nusrat Jahan",
    event: "Winter Frequencies",
    date: "22 Dec, 9:14 PM",
    amount: "৳4,080",
    stripeStatus: "Succeeded",
    bookingStatus: "Paid",
  },
  {
    bookingCode: "ASH-20418",
    paymentId: "pi_3QxM...1kW9",
    attendee: "Imran Hossain",
    event: "Winter Frequencies",
    date: "22 Dec, 8:51 PM",
    amount: "৳4,960",
    stripeStatus: "Succeeded",
    bookingStatus: "Paid",
  },
  {
    bookingCode: "ASH-20415",
    paymentId: "pi_3QxJ...5rA4",
    attendee: "Sadia Islam",
    event: "Short Reel Festival",
    date: "22 Dec, 6:02 PM",
    amount: "৳340",
    stripeStatus: "Succeeded",
    bookingStatus: "Paid",
  },
  {
    bookingCode: "ASH-20412",
    paymentId: "pi_3QxH...0cY7",
    attendee: "Rakib Hasan",
    event: "Deadpan District",
    date: "22 Dec, 4:40 PM",
    amount: "৳1,280",
    stripeStatus: "Failed",
    bookingStatus: "Cancelled",
  },
  {
    bookingCode: "ASH-20411",
    paymentId: "pi_3QxG...3dM1",
    attendee: "Arif Chowdhury",
    event: "Winter Frequencies",
    date: "22 Dec, 3:27 PM",
    amount: "৳3,540",
    stripeStatus: "Succeeded",
    bookingStatus: "Approved",
  },
  {
    bookingCode: "ASH-20402",
    paymentId: "pi_3QxB...9vL6",
    attendee: "Nusrat Jahan",
    event: "Short Reel Festival",
    date: "22 Dec, 1:10 PM",
    amount: "৳680",
    stripeStatus: "Incomplete",
    bookingStatus: "Pending",
  },
  {
    bookingCode: "ASH-19720",
    paymentId: "pi_3QrT...7hE5",
    attendee: "Nusrat Jahan",
    event: "Old Town Food Trail",
    date: "27 Nov, 11:05 AM",
    amount: "৳1,480",
    stripeStatus: "Refunded",
    bookingStatus: "Cancelled",
  },
];

function StripeStatusBadge({ status }: { status: StripeStatus }) {
  switch (status) {
    case "Succeeded":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E8A8] bg-[#EDF5D9] px-2.5 py-0.5 text-xs font-medium text-[#4E6D13]">
          <Check className="h-3 w-3" />
          Succeeded
        </span>
      );
    case "Failed":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C6C6] bg-[#FDF1F1] px-2.5 py-0.5 text-xs font-medium text-[#B83232]">
          <X className="h-3 w-3" />
          Failed
        </span>
      );
    case "Incomplete":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3DFB1] bg-[#FEF6E6] px-2.5 py-0.5 text-xs font-medium text-[#9A6B16]">
          <Clock className="h-3 w-3" />
          Incomplete
        </span>
      );
    case "Refunded":
      return (
        <span className="inline-flex items-center gap-1 rounded-full border border-[#D5E0E0] bg-[#EEF3F3] px-2.5 py-0.5 text-xs font-medium text-[#4A5D5D]">
          <ChevronLeft className="h-3 w-3" />
          Refunded
        </span>
      );
  }
}

export default function PaymentsPage() {
  const [search, setSearch] = useState("");
  const [paymentFilter, setPaymentFilter] = useState("All payments");
  const [rangeFilter, setRangeFilter] = useState("Last 30 days");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPayments = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PAYMENTS.filter((p) => {
      const matchesSearch =
        !q ||
        p.bookingCode.toLowerCase().includes(q) ||
        p.paymentId.toLowerCase().includes(q) ||
        p.attendee.toLowerCase().includes(q);
      const matchesType =
        paymentFilter === "All payments" || p.stripeStatus === paymentFilter;
      return matchesSearch && matchesType;
    });
  }, [search, paymentFilter]);

  const handleExportCsv = () => {
    const header = [
      "Booking",
      "Payment ID",
      "Attendee",
      "Event",
      "Date",
      "Amount",
      "Stripe",
      "Booking status",
    ];
    const rows = filteredPayments.map((p) => [
      p.bookingCode,
      p.paymentId,
      p.attendee,
      p.event,
      `"${p.date}"`,
      p.amount,
      p.stripeStatus,
      p.bookingStatus,
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ashor-payments.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
            Payments
          </h1>
          <p className="mt-1 text-sm text-[#5F7373]">
            Every Stripe payment and the booking it belongs to.
          </p>
        </div>

        <Button
          type="button"
          variant="outline"
          onClick={handleExportCsv}
          className="h-10 w-fit gap-2 rounded-lg border-[#D5E0E0] bg-white px-4 text-sm font-semibold text-[#071414] hover:bg-gray-50"
        >
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* KPI CARDS */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard
          label="Received in December"
          value="৳1.62M"
          subtext="1,908 payments"
        />
        <KpiCard label="Refunded" value="৳38,400" subtext="31 refunds" />
        <KpiCard
          label="Failed"
          value="54"
          subtext="Seats went back on sale"
        />
      </div>

      {/* SEARCH & FILTERS */}
      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7F7F]" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by booking, payment ID or name"
            className="h-10 rounded-lg border-[#D5E0E0] bg-white pl-10 text-sm text-[#071414] placeholder:text-[#7E9292] focus-visible:ring-[#12494B]"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <select
              aria-label="Filter by payment status"
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B] sm:w-40"
            >
              <option value="All payments">All payments</option>
              <option value="Succeeded">Succeeded</option>
              <option value="Failed">Failed</option>
              <option value="Incomplete">Incomplete</option>
              <option value="Refunded">Refunded</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>

          <div className="relative">
            <select
              aria-label="Filter by date range"
              value={rangeFilter}
              onChange={(e) => setRangeFilter(e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B] sm:w-40"
            >
              <option value="Last 30 days">Last 30 days</option>
              <option value="Last 7 days">Last 7 days</option>
              <option value="Last 90 days">Last 90 days</option>
              <option value="All time">All time</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>
        </div>
      </div>

      {/* PAYMENTS TABLE */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC] bg-white">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
              <th className="px-4 py-3 font-medium">Booking</th>
              <th className="px-4 py-3 font-medium">Attendee</th>
              <th className="px-4 py-3 font-medium">Event</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium">Amount</th>
              <th className="px-4 py-3 font-medium">Stripe</th>
              <th className="px-4 py-3 font-medium">Booking status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5ECEC] text-sm">
            {filteredPayments.map((payment) => (
              <tr
                key={payment.bookingCode}
                className="bg-white hover:bg-[#FAFDFD]"
              >
                <td className="px-4 py-3.5">
                  <p className="font-semibold text-[#071414]">
                    {payment.bookingCode}
                  </p>
                  <p className="text-xs text-[#6B7F7F]">{payment.paymentId}</p>
                </td>
                <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                  {payment.attendee}
                </td>
                <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                  {payment.event}
                </td>
                <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                  {payment.date}
                </td>
                <td className="px-4 py-3.5 text-sm font-semibold text-[#071414]">
                  {payment.amount}
                </td>
                <td className="px-4 py-3.5">
                  <StripeStatusBadge status={payment.stripeStatus} />
                </td>
                <td className="px-4 py-3.5">
                  <StatusPill status={payment.bookingStatus} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FOOTER PAGINATION */}
      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-[#5F7373]">
          Showing 1 to {filteredPayments.length} of 1,993 payments
        </p>

        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={cn(
                "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border text-xs font-semibold transition-colors",
                currentPage === page
                  ? "border-[#12494B] bg-[#12494B] text-white"
                  : "border-[#D5E0E0] bg-white text-[#071414] hover:bg-gray-50"
              )}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(4, p + 1))}
            className="flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#071414] hover:bg-gray-50"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
