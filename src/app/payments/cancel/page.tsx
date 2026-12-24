"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, XCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

function PaymentCancelContent() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("event_id");

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-8">
      <div className="w-full max-w-md rounded-2xl border border-[#E5ECEC] bg-white p-6 shadow-xs sm:p-8">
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

        <div className="mt-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FDF1F1] text-[#B83232]">
          <XCircle className="h-6 w-6" />
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#071414]">
          Payment cancelled
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#5F7373]">
          No charge was made to your card. Your seats were not reserved, so you
          can return to the event and try again whenever you are ready.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link
            href={eventId ? `/events/${eventId}` : "/events"}
            className="flex-1"
          >
            <Button
              type="button"
              className="h-11 w-full gap-2 rounded-xl bg-[#A9DF32] text-sm font-semibold text-[#071414] hover:bg-[#98CE25]"
            >
              <ArrowLeft className="h-4 w-4" />
              {eventId ? "Back to event" : "Browse events"}
            </Button>
          </Link>

          <Link href="/events" className="flex-1">
            <Button
              type="button"
              variant="outline"
              className="h-11 w-full rounded-xl border-[#D5E0E0] bg-white text-sm font-semibold text-[#071414] hover:bg-gray-50"
            >
              All events
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function Cancel() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAFA]">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex flex-1 items-center justify-center px-4 py-12">
            <p className="text-sm text-[#5F7373]">Loading...</p>
          </main>
        }
      >
        <PaymentCancelContent />
      </Suspense>
      <Footer />
    </div>
  );
}
