"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Calendar,
  CreditCard,
  LayoutGrid,
  List,
  LogOut,
  Plus,
  Search,
  Ticket,
  Users,
  type LucideIcon,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { signOut, useSession } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

type DashboardRole = "admin" | "attendee" | "organizer";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

interface RoleTheme {
  subtitle: string;
  fallbackName: string;
  sidebarVars: React.CSSProperties;
  sidebarClass: string;
  logoTextClass: string;
  subtitleClass: string;
  activeItemClass: string;
  inactiveItemClass: string;
  dividerClass: string;
  avatarFallbackClass: string;
  userNameClass: string;
  logoutClass: string;
  navItems: NavItem[];
}

const ROLE_THEMES: Record<DashboardRole, RoleTheme> = {
  admin: {
    subtitle: "Admin dashboard",
    fallbackName: "Farhana Karim",
    sidebarVars: {
      "--sidebar": "#041515",
      "--sidebar-foreground": "#ffffff",
      "--sidebar-border": "rgba(255, 255, 255, 0.1)",
    } as React.CSSProperties,
    sidebarClass: "border-r-0",
    logoTextClass: "text-white",
    subtitleClass: "text-white/55",
    activeItemClass: "bg-white text-[#071414] font-semibold hover:bg-white hover:text-[#071414]",
    inactiveItemClass: "text-white/70 hover:bg-white/10 hover:text-white",
    dividerClass: "border-white/15",
    avatarFallbackClass: "bg-white/90 text-[#041515]",
    userNameClass: "text-white",
    logoutClass: "text-white/60 hover:text-white",
    navItems: [
      { label: "Overview", href: "/admin/overview", icon: LayoutGrid },
      { label: "Users", href: "/admin/users", icon: Users },
      { label: "Events", href: "/admin/events", icon: Calendar },
      { label: "Payments", href: "/admin/payments", icon: CreditCard },
    ],
  },
  attendee: {
    subtitle: "Attendee dashboard",
    fallbackName: "Nusrat Jahan",
    sidebarVars: {
      "--sidebar": "#ffffff",
      "--sidebar-foreground": "#071414",
      "--sidebar-border": "#E5ECEC",
    } as React.CSSProperties,
    sidebarClass: "border-r border-[#E5ECEC]",
    logoTextClass: "text-[#071414]",
    subtitleClass: "text-[#5F7373]",
    activeItemClass: "bg-[#EDF5D9] text-[#071414] font-semibold hover:bg-[#EDF5D9] hover:text-[#071414]",
    inactiveItemClass: "text-[#425555] hover:bg-[#F3F7F7] hover:text-[#071414]",
    dividerClass: "border-[#E5ECEC]",
    avatarFallbackClass: "bg-[#D8EAE9] text-[#12494B]",
    userNameClass: "text-[#071414]",
    logoutClass: "text-[#5F7373] hover:text-[#071414]",
    navItems: [
      { label: "Overview", href: "/attendee/overview", icon: LayoutGrid },
      { label: "My tickets", href: "/attendee/tickets", icon: Ticket },
      { label: "Browse events", href: "/events", icon: Search },
    ],
  },
  organizer: {
    subtitle: "Organizer dashboard",
    fallbackName: "Tanvir Ahmed",
    sidebarVars: {
      "--sidebar": "#12494B",
      "--sidebar-foreground": "#ffffff",
      "--sidebar-border": "rgba(255, 255, 255, 0.14)",
    } as React.CSSProperties,
    sidebarClass: "border-r-0",
    logoTextClass: "text-white",
    subtitleClass: "text-white/70",
    activeItemClass: "bg-[#A9DF32] text-[#071414] font-semibold hover:bg-[#A9DF32] hover:text-[#071414]",
    inactiveItemClass: "text-white/75 hover:bg-white/10 hover:text-white",
    dividerClass: "border-white/20",
    avatarFallbackClass: "bg-white/90 text-[#12494B]",
    userNameClass: "text-white",
    logoutClass: "text-white/70 hover:text-white",
    navItems: [
      { label: "Overview", href: "/organizer/overview", icon: LayoutGrid },
      { label: "My events", href: "/organizer/events", icon: Calendar },
      { label: "Create event", href: "/organizer/create-event", icon: Plus },
      { label: "Bookings", href: "/organizer/bookings", icon: List },
    ],
  },
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getRoleFromPathname(pathname: string): DashboardRole {
  if (pathname.startsWith("/admin")) return "admin";
  if (pathname.startsWith("/organizer")) return "organizer";
  return "attendee";
}

export function AppSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();

  const role = getRoleFromPathname(pathname);
  const theme = ROLE_THEMES[role];

  const userName = session?.user?.name || theme.fallbackName;
  const userImage = session?.user?.image;
  const initials = getInitials(userName);

  const handleLogout = async () => {
    await signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <Sidebar style={theme.sidebarVars} className={theme.sidebarClass}>
      <SidebarHeader className="px-5 pt-5 pb-4">
        <Link href={`/${role}/overview`} className="flex items-center gap-2.5">
          <Image
            src="/images/logo.jpg"
            alt="Ashor logo"
            width={28}
            height={28}
            priority
            className="h-7 w-7 shrink-0 rounded-md object-contain"
          />
          <span className={cn("text-xl font-bold tracking-tight", theme.logoTextClass)}>
            ashor
          </span>
        </Link>
        <p className={cn("mt-1.5 text-xs font-medium", theme.subtitleClass)}>
          {theme.subtitle}
        </p>
      </SidebarHeader>

      <SidebarContent className="px-3 py-2">
        <SidebarGroup className="p-0">
          <SidebarMenu className="gap-1.5">
            {theme.navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== `/${role}/overview` && pathname.startsWith(item.href));
              const Icon = item.icon;

              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    render={<Link href={item.href} />}
                    isActive={isActive}
                    className={cn(
                      "h-10 rounded-lg px-3.5 text-sm transition-colors",
                      isActive ? theme.activeItemClass : theme.inactiveItemClass
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="px-4 pb-5 pt-3">
        <div className={cn("border-t border-dashed pt-4", theme.dividerClass)}>
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="flex min-w-0 flex-1 items-center gap-3 rounded-lg transition-opacity hover:opacity-85"
            >
              {userImage ? (
                <img
                  src={userImage}
                  alt={userName}
                  className="h-9 w-9 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                    theme.avatarFallbackClass
                  )}
                >
                  {initials}
                </div>
              )}

              <p className={cn("truncate text-sm font-semibold leading-tight", theme.userNameClass)}>
                {userName}
              </p>
            </Link>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Log out"
              title="Log out"
              className={cn(
                "flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg transition-colors hover:bg-white/10",
                theme.logoutClass
              )}
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}