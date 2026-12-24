import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/app/components/app-sidebar";
import { auth } from "@/lib/auth";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="min-h-screen min-w-0 flex-1 bg-[#F7FAFA]">
        <div className="flex items-center border-b border-[#E5ECEC] bg-white px-4 py-2.5 md:hidden">
          <SidebarTrigger />
          <span className="ml-2 text-sm font-semibold text-[#071414]">
            ashor
          </span>
        </div>
        {children}
      </main>
    </SidebarProvider>
  );
}