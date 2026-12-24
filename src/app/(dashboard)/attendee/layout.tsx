import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getOverviewPathByRole } from "@/lib/role-redirect";

export default async function AttendeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login?callbackUrl=/attendee/overview");
  }

  const role = ((session.user as { role?: string | null }).role || "attendee").toLowerCase();
  if (role !== "attendee") {
    redirect(getOverviewPathByRole(role));
  }

  return <>{children}</>;
}

