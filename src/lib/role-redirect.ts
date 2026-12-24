export type UserRole = "admin" | "organizer" | "attendee";

export function getOverviewPathByRole(role?: string | null): string {
  switch ((role || "").toLowerCase()) {
    case "admin":
      return "/admin/overview";
    case "organizer":
      return "/organizer/overview";
    case "attendee":
    default:
      return "/attendee/overview";
  }
}

export function isPathAllowedForRole(
  path: string,
  role?: string | null
): boolean {
  if (!path.startsWith("/") || path.startsWith("//")) return false;
  const normalizedRole = (role || "attendee").toLowerCase();

  if (path.startsWith("/admin")) return normalizedRole === "admin";
  if (path.startsWith("/organizer")) return normalizedRole === "organizer";
  if (path.startsWith("/attendee")) return normalizedRole === "attendee";

  return true;
}