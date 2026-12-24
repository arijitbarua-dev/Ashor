import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getOverviewPathByRole } from "@/lib/role-redirect";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login?callbackUrl=/admin/overview");
  }

  const role = ((session.user as { role?: string | null }).role || "attendee").toLowerCase();
  if (role !== "admin") {
    redirect(getOverviewPathByRole(role));
  }

  return <>{children}</>;
}

