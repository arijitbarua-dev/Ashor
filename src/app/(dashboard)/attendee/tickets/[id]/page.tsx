
"use client";

import {
  Download,
  ArrowLeft,
  Check,
  Circle,
  CalendarDays,
  MapPin,
  Ticket,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { QRCodeSVG } from "qrcode.react";

export default function TicketDetailsPage() {
  const booking = {
    event: "First Pot: clay workshop",
    organizer: "Workshop by Mati Studio",
    date: "Sat 9 Jan 2027, 11:00 AM",
    venue: "Mati Studio, Dhanmondi, Dhaka",
    name: "Nusrat Jahan",
    ticket: "1 × Wheel seat",
    bookingId: "ASH-20377",
    qrCode: "ASH-20377-FIRST-POT",
  };

  const steps = [
    {
      title: "Pending",
      description: "Seats held",
      completed: true,
    },
    {
      title: "Paid",
      description: "Payment verified",
      completed: true,
    },
    {
      title: "Approved",
      description: "QR ticket opens",
      completed: true,
    },
    {
      title: "Completed",
      description: "Checked in at the gate",
      completed: false,
    },
  ];

  const handleDownload = () => {
    window.print();
  };

  const handleCancel = () => {
    // Connect your cancellation API here.
    alert("Cancellation request initiated.");
  };

  return (
    <main className="min-h-screen bg-[#f1f5f4] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1200px]">

        {/* Header */}
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#101b1b] sm:text-3xl">
              Your ticket
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Approved. Show this code at the gate.
            </p>
          </div>

          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Button
              onClick={handleDownload}
              className="h-10 rounded-lg bg-[#071111] px-4 text-sm font-semibold text-white hover:bg-gray-800"
            >
              <Download size={16} />
              Download PDF
            </Button>

            <Button
              variant="outline"
              className="h-10 rounded-lg border-[#aabcbc] bg-white px-4 text-sm font-semibold text-gray-900 hover:bg-gray-100"
              onClick={() => {
                window.location.href = "/tickets";
              }}
            >
              Back to my tickets
            </Button>
          </div>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(250px,0.34fr)]">

          {/* Ticket */}
          <Card className="overflow-hidden rounded-[20px] border-0 bg-white p-0 shadow-none">
            <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.35fr)_minmax(220px,0.65fr)]">

              {/* Left ticket section */}
              <div className="relative flex min-h-[280px] flex-col justify-between bg-[#164b4b] p-5 text-white sm:p-6 lg:p-7">

                {/* Event organizer */}
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-3xl">
                    🏺
                  </div>

                  <p className="text-sm font-medium text-[#d4e7e5]">
                    {booking.organizer}
                  </p>
                </div>

                {/* Event information */}
                <div className="mt-7">
                  <h2 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                    {booking.event}
                  </h2>

                  <div className="mt-2 space-y-1 text-sm text-[#d8e9e7]">
                    <p>{booking.date}</p>
                    <p>{booking.venue}</p>
                  </div>
                </div>

                {/* Attendee details */}
                <div className="mt-7 grid grid-cols-3 gap-2">
                  <div>
                    <p className="text-xs text-[#b7d2d0]">Name</p>
                    <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                      {booking.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#b7d2d0]">Ticket</p>
                    <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                      {booking.ticket}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-[#b7d2d0]">Booking</p>
                    <p className="mt-1 text-xs font-bold text-white sm:text-sm">
                      {booking.bookingId}
                    </p>
                  </div>
                </div>
              </div>

              {/* QR code section */}
              <div className="relative flex min-h-[235px] flex-col items-center justify-center bg-white px-5 py-7 text-center">

                {/* Dashed divider */}
                <div className="absolute left-0 top-0 hidden h-full border-l-2 border-dashed border-[#164b4b] md:block" />

                <div className="rounded-sm bg-white p-2">
                  <QRCodeSVG
                    value={booking.qrCode}
                    size={144}
                    level="H"
                    bgColor="#ffffff"
                    fgColor="#071111"
                    includeMargin={false}
                  />
                </div>

                <p className="mt-3 text-sm font-bold tracking-wide text-[#101b1b]">
                  7KQ2M
                </p>

                <p className="mt-1 max-w-[170px] text-xs leading-relaxed text-gray-600">
                  Read this out if the code won’t scan
                </p>
              </div>
            </div>
          </Card>

          {/* Cancellation card */}
          <Card className="rounded-xl border-[#dce4e4] bg-white p-4 shadow-none sm:p-5">
            <h3 className="text-base font-bold text-[#101b1b]">
              Need to cancel?
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              Cancel before 6 Jan, 11:00 AM for a full refund of ৳1,840.
              Your seat goes back on sale.
            </p>

            <Button
              variant="outline"
              onClick={handleCancel}
              className="mt-3 h-10 w-full rounded-lg border-[#e9a49d] bg-white text-sm font-semibold text-[#b42318] hover:bg-red-50 hover:text-red-700"
            >
              <X size={15} />
              Cancel booking
            </Button>
          </Card>
        </div>

        {/* Booking progress */}
        <Card className="mt-4 rounded-xl border-[#dce4e4] bg-white p-4 shadow-none sm:p-5">
          <h3 className="text-base font-bold text-[#101b1b]">
            Booking status
          </h3>

          <div className="mt-5 grid grid-cols-2 gap-y-6 md:grid-cols-4 md:gap-0">
            {steps.map((step, index) => (
              <div key={step.title} className="relative pr-3">

                {/* Progress line */}
                {index !== steps.length - 1 && (
                  <div
                    className={`absolute left-6 right-0 top-[9px] hidden border-t md:block ${
                      index < 2
                        ? "border-[#164b4b]"
                        : "border-dashed border-[#9aabab]"
                    }`}
                  />
                )}

                {/* Step icon */}
                <div className="relative z-10 flex items-center">
                  {step.completed ? (
                    <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#164b4b] text-white">
                      <Check size={12} strokeWidth={3} />
                    </div>
                  ) : (
                    <div className="flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[#aabcbc] bg-white">
                      <Circle size={10} className="text-transparent" />
                    </div>
                  )}
                </div>

                {/* Step details */}
                <div className="mt-2">
                  <p className="text-sm font-bold text-[#101b1b]">
                    {step.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </main>
  );
}