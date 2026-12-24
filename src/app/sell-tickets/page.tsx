"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowRight,
  CalendarPlus,
  CheckCircle2,
  CreditCard,
  QrCode,
  ShieldCheck,
  Ticket,
  UserPlus,
} from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";

const STEPS = [
  {
    number: "01",
    icon: UserPlus,
    title: "Sign up as an organizer",
    description:
      "Create your Ashor account and choose the Organizer role. Signing up is required before you can list events or sell tickets.",
  },
  {
    number: "02",
    icon: CalendarPlus,
    title: "Create your event & tiers",
    description:
      "Add your event name, date, venue, poster image, and ticket tiers (such as General, Front standing, or VIP) with prices and seat limits.",
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Admin review & go live",
    description:
      "Our team reviews every new event to keep listings trustworthy. Once approved, your event goes live on the public Events page.",
  },
  {
    number: "04",
    icon: QrCode,
    title: "Approve & scan at the gate",
    description:
      "Attendees pay securely via Stripe. Approve paid bookings from your Organizer dashboard and scan QR or 5-character codes at entry.",
  },
];

const HIGHLIGHTS = [
  {
    icon: Ticket,
    title: "Live seat inventory",
    description:
      "Every card and event page shows real-time remaining seats so buyers always know what is left.",
  },
  {
    icon: CreditCard,
    title: "Verified Stripe checkout",
    description:
      "Bookings are only confirmed after Stripe verifies payment, preventing double-booking or unpaid holds.",
  },
  {
    icon: CheckCircle2,
    title: "One dashboard for everything",
    description:
      "Track ticket revenue, daily sales charts, per-event seat bars, and export CSV reports anytime.",
  },
];

export default function SellTicketsPage() {
  const { data: session } = useSession();
  const role = (session?.user as { role?: string | null } | undefined)?.role;
  const primaryHref =
    role === "organizer" ? "/organizer/create-event" : "/signup";
  const primaryLabel =
    role === "organizer" ? "Create an event" : "Sign up to sell tickets";

  return (
    <div className="flex min-h-screen flex-col bg-[#F7FAFA]">
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="mx-auto max-w-[1160px] px-4 pt-12 pb-10 sm:px-8 sm:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-3xl bg-[#12494B] px-6 py-12 text-white sm:px-12 sm:py-16"
          >
            <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-[#DDF69A]">
              For event organizers across Bangladesh
            </span>

            <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
              Sell tickets online without the guesswork.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
              Set up your event in minutes, collect verified Stripe payments,
              manage seat tiers, and check attendees in at the gate with QR
              codes. To sell tickets on Ashor, you must first sign up for an
              account.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href={primaryHref}>
                <Button className="h-11 gap-2 rounded-xl bg-[#A9DF32] px-6 text-sm font-bold text-[#071414] hover:bg-[#98CE25]">
                  {primaryLabel}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>

              {!session?.user && (
                <Link href="/login">
                  <Button
                    variant="outline"
                    className="h-11 rounded-xl border-white/30 bg-transparent px-6 text-sm font-semibold text-white hover:bg-white/10"
                  >
                    Already have an account? Log in
                  </Button>
                </Link>
              )}
            </div>
          </motion.div>
        </section>

        {/* HOW THE SYSTEM WORKS */}
        <section className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8 sm:py-12">
          <div className="max-w-xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
              How selling tickets works
            </h2>
            <p className="mt-2 text-sm text-[#5F7373] sm:text-base">
              From signing up to scanning the first ticket at the door.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  className="flex flex-col justify-between rounded-2xl border border-[#E5ECEC] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-wider text-[#5B7A1B]">
                        STEP {step.number}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EDF5D9] text-[#12494B]">
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-4 text-base font-bold text-[#071414]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5F7373]">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="mx-auto max-w-[1160px] px-4 py-8 sm:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E5ECEC] bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#12494B] text-[#A9DF32]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-[#071414]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5F7373]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="mx-auto max-w-[1160px] px-4 pt-6 pb-14 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#A9DF32] px-6 py-8 sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[#071414]">
                Ready to list your event?
              </h2>
              <p className="mt-1 text-sm text-[#1F2D0B]">
                Sign up as an organizer to submit your event for approval and
                start selling tickets.
              </p>
            </div>

            <Link href={primaryHref}>
              <Button className="h-11 shrink-0 rounded-xl bg-[#071414] px-6 text-sm font-semibold text-white hover:bg-[#12494B]">
                {primaryLabel}
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
