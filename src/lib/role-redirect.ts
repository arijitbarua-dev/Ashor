export type UserRole = "admin" | "organizer" | "attendee";

export function getOverviewPathByRole(role?: string | null): string {
  switch (role) {
    case "admin":
      return "/admin/overview";
    case "organizer":
      return "/organizer/overview";
    case "attendee":
    default:
      return "/attendee/overview";
  }
}