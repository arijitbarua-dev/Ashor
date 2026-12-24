import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import {
  getOverviewPathByRole,
  isPathAllowedForRole,
} from "@/lib/role-redirect";

export default async function AuthRedirectPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  const role = (session.user as { role?: string | null }).role;
  const { callbackUrl } = await searchParams;

  if (callbackUrl && isPathAllowedForRole(callbackUrl, role)) {
    redirect(callbackUrl);
  }

  redirect(getOverviewPathByRole(role));
}
