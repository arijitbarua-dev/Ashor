
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HowItWorksSection() {
  const steps = [
    {
      number: "1",
      title: "Pick your seats",
      description:
        "Choose a ticket type. We hold your seats for 10 minutes, so nobody else can take them.",
    },
    {
      number: "2",
      title: "Pay online",
      description:
        "Pay by card through Stripe. The booking is confirmed only after the server verifies the payment.",
    },
    {
      number: "3",
      title: "Show your code",
      description:
        "Once the organizer approves the booking, your QR ticket opens. Show it at the gate.",
    },
  ];

  return (
    <section className="w-full bg-[#f3f6f5] px-5 py-12 sm:px-8 md:px-10 lg:px-14 lg:py-16">
      <div className="mx-auto max-w-[1120px]">
        {/* How it works heading */}
        <h1 className="mb-5 text-2xl font-bold tracking-tight text-[#101a18] sm:text-3xl">
          From seat to gate
        </h1>

        {/* Steps Card */}
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#dfe7e5] bg-white md:grid-cols-3">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`
                min-w-0 px-5 py-5 sm:px-6 sm:py-6
                ${
                  index !== steps.length - 1
                    ? "border-b border-dashed border-[#cbd7d4] md:border-b-0 md:border-r"
                    : ""
                }
              `}
            >
              <div className="mb-3 text-2xl font-bold leading-none text-[#50751b] sm:text-3xl">
                {step.number}
              </div>

              <h2 className="mb-2 text-base font-bold tracking-tight text-[#101a18] sm:text-lg">
                {step.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#56615f] sm:text-[15px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Organizer CTA Section */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#a5df2e] px-6 py-8 sm:px-8 sm:py-9 md:mt-12 md:flex-row md:items-center lg:px-9">
          <div className="max-w-[480px]">
            <h2 className="mb-2 text-2xl font-bold tracking-tight text-[#07100a] sm:text-3xl md:text-[34px]">
              Putting something on?
            </h2>

            <p className="max-w-[450px] text-sm leading-relaxed text-[#17200e] sm:text-base">
              Create the event, set your ticket types and seat counts,
              and approve bookings from one dashboard.
            </p>
          </div>

          <Link href="/signup" className="w-full sm:w-auto">
            <Button
              className="
                h-auto min-h-11 w-full shrink-0 rounded-lg
                bg-[#050c09] px-6 py-3 text-sm font-semibold
                text-white shadow-none
                hover:bg-[#17251c]
                sm:w-auto
              "
            >
              Create an organizer account
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}