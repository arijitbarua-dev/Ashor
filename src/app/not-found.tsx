import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F4F7F6] px-4 text-center">
      <p className="text-7xl font-extrabold leading-none tracking-tight text-[#12494B] sm:text-8xl">
        404
      </p>

      <h1 className="mt-4 text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
        There&rsquo;s no page here
      </h1>

      <p className="mt-2 max-w-md text-sm text-[#5F7373]">
        The link may be old, or the event may have been taken down.
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href="/events">
          <Button className="h-10 rounded-lg bg-[#071414] px-5 text-sm font-semibold text-white hover:bg-[#12494B]">
            Browse events
          </Button>
        </Link>

        <Link href="/">
          <Button
            variant="outline"
            className="h-10 rounded-lg border-[#D5E0E0] bg-white px-5 text-sm font-semibold text-[#071414] hover:bg-gray-50"
          >
            Go home
          </Button>
        </Link>
      </div>
    </main>
  );
}

