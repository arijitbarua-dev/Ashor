import { Check, Clock, CreditCard, X } from "lucide-react";

export type EventArtworkKind =
  | "spring-jam"
  | "clay-pot"
  | "harbour-shorts"
  | "winter-frequencies";

export function EventThumbnail({
  kind,
  className = "h-10 w-10 shrink-0 rounded-lg",
}: {
  kind: EventArtworkKind;
  className?: string;
}) {
  if (kind === "clay-pot") {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#B7D6EC" />
        <ellipse cx="20" cy="31" rx="11" ry="3" fill="#183A3B" />
        <path
          d="M15 11H25L23.5 14.5C26.5 16.5 27.5 20.5 26.5 24.5C25.7 27.6 23.2 30 20 30C16.8 30 14.3 27.6 13.5 24.5C12.5 20.5 13.5 16.5 16.5 14.5L15 11Z"
          fill="#F06B47"
        />
        <ellipse cx="20" cy="11" rx="5" ry="1.5" fill="#071414" />
        <path d="M13.6 20.5H26.4" stroke="#F8D8C8" strokeWidth="1.4" />
        <path d="M14.1 23.5H25.9" stroke="#F8D8C8" strokeWidth="1.4" />
      </svg>
    );
  }

  if (kind === "harbour-shorts") {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#050C0B" />
        <path d="M10 20L36 6V34L10 20Z" fill="#9BD92B" />
        <circle cx="11" cy="20" r="3" fill="#F4F8EC" />
      </svg>
    );
  }

  if (kind === "winter-frequencies") {
    return (
      <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
        <rect width="40" height="40" rx="8" fill="#0D2627" />
        <path d="M4 30C12 18 28 18 36 30" stroke="#A9DF32" strokeWidth="3.5" fill="none" />
        <path d="M4 22C13 11 27 11 36 22" stroke="#F06B47" strokeWidth="3.5" fill="none" />
        <path d="M6 14C14 6 26 6 34 14" stroke="#53B7A8" strokeWidth="3" fill="none" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="#F5EFE0" />
      <circle cx="20" cy="22" r="10" fill="#F7C97E" />
      <rect x="0" y="24" width="40" height="16" fill="#12494B" />
      <rect x="0" y="29" width="40" height="4" fill="#2A7A76" />
      <rect x="0" y="34" width="40" height="6" fill="#6BB88F" />
    </svg>
  );
}

export function StatusPill({
  status,
}: {
  status:
    | "In review"
    | "Approved"
    | "Rejected"
    | "Paid"
    | "Pending"
    | "Cancelled"
    | "Completed";
}) {
  switch (status) {
    case "In review":
    case "Pending":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F3DFB1] bg-[#FEF6E6] px-2.5 py-0.5 text-xs font-medium text-[#9A6B16]">
          <Clock className="h-3 w-3" />
          {status}
        </span>
      );
    case "Approved":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E8A8] bg-[#EDF5D9] px-2.5 py-0.5 text-xs font-medium text-[#4E6D13]">
          <Check className="h-3 w-3" />
          {status}
        </span>
      );
    case "Paid":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CFE0FF] bg-[#EAF2FF] px-2.5 py-0.5 text-xs font-medium text-[#2F6FED]">
          <CreditCard className="h-3 w-3" />
          {status}
        </span>
      );
    case "Rejected":
    case "Cancelled":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C6C6] bg-[#FDF1F1] px-2.5 py-0.5 text-xs font-medium text-[#B83232]">
          <X className="h-3 w-3" />
          {status}
        </span>
      );
    case "Completed":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#CDE0E0] bg-[#EDF5F5] px-2.5 py-0.5 text-xs font-medium text-[#12494B]">
          <Check className="h-3 w-3" />
          {status}
        </span>
      );
  }
}

export function KpiCard({
  label,
  value,
  subtext,
}: {
  label: string;
  value: string;
  subtext: string;
}) {
  return (
    <div className="rounded-xl border border-[#E5ECEC] bg-white p-5">
      <p className="text-xs font-medium text-[#5F7373]">{label}</p>
      <p className="mt-1.5 text-2xl font-bold tracking-tight text-[#071414] sm:text-[28px]">
        {value}
      </p>
      <p className="mt-1.5 text-xs text-[#6B7F7F]">{subtext}</p>
    </div>
  );
}