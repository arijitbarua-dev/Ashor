"use client";

import { useMemo, useState } from "react";
import { Check, ChevronDown, ChevronRight, Lock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KpiCard } from "@/app/components/dashboard/overview-shared";
import { cn } from "@/lib/utils";

type RoleName = "Attendee" | "Organizer" | "Admin";
type AccountStatus = "Active" | "Blocked";

interface AdminUserRow {
  id: string;
  initials: string;
  name: string;
  email: string;
  role: RoleName;
  activity: string;
  joined: string;
  status: AccountStatus;
  isSelf?: boolean;
}

const INITIAL_USERS: AdminUserRow[] = [
  {
    id: "u1",
    initials: "NJ",
    name: "Nusrat Jahan",
    email: "nusrat@example.com",
    role: "Attendee",
    activity: "5 bookings",
    joined: "12 Nov 2026",
    status: "Active",
  },
  {
    id: "u2",
    initials: "TA",
    name: "Tanvir Ahmed",
    email: "tanvir@example.com",
    role: "Organizer",
    activity: "5 events",
    joined: "3 Sep 2026",
    status: "Active",
  },
  {
    id: "u3",
    initials: "FK",
    name: "Farhana Karim",
    email: "farhana@example.com",
    role: "Admin",
    activity: "You",
    joined: "1 Jul 2026",
    status: "Active",
    isSelf: true,
  },
  {
    id: "u4",
    initials: "IH",
    name: "Imran Hossain",
    email: "imran@example.com",
    role: "Attendee",
    activity: "2 bookings",
    joined: "20 Dec 2026",
    status: "Active",
  },
  {
    id: "u5",
    initials: "SI",
    name: "Sadia Islam",
    email: "sadia@example.com",
    role: "Attendee",
    activity: "9 bookings",
    joined: "18 Oct 2026",
    status: "Active",
  },
  {
    id: "u6",
    initials: "KR",
    name: "Kamrul Rahman",
    email: "kamrul@example.com",
    role: "Organizer",
    activity: "1 event",
    joined: "9 Oct 2026",
    status: "Blocked",
  },
  {
    id: "u7",
    initials: "MB",
    name: "Mitu Barua",
    email: "mitu@example.com",
    role: "Attendee",
    activity: "4 bookings",
    joined: "27 Aug 2026",
    status: "Active",
  },
  {
    id: "u8",
    initials: "RD",
    name: "Rupa Das",
    email: "rupa@example.com",
    role: "Organizer",
    activity: "11 events",
    joined: "15 Jul 2026",
    status: "Active",
  },
];

export default function UsersPage() {
  const [users, setUsers] = useState<AdminUserRow[]>(INITIAL_USERS);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All roles");
  const [statusFilter, setStatusFilter] = useState("Active and blocked");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const matchesSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q);
      const matchesRole = roleFilter === "All roles" || u.role === roleFilter;
      const matchesStatus =
        statusFilter === "Active and blocked" || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const handleRoleChange = (id: string, nextRole: RoleName) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, role: nextRole } : u))
    );
  };

  const handleToggleBlock = (id: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === id
          ? { ...u, status: u.status === "Active" ? "Blocked" : "Active" }
          : u
      )
    );
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#071414] sm:text-3xl">
          Users
        </h1>
        <p className="mt-1 text-sm text-[#5F7373]">
          Change a role or block an account. Changes take effect on the next
          request.
        </p>
      </div>

      {/* KPI CARDS */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Attendees" value="1,213" subtext="Buy tickets" />
        <KpiCard
          label="Organizers"
          value="68"
          subtext="Create events and approve bookings"
        />
        <KpiCard label="Admins" value="3" subtext="Manage the platform" />
        <KpiCard
          label="Blocked"
          value="7"
          subtext="Can't log in or call the API"
        />
      </div>

      {/* SEARCH & FILTERS */}
      <div className="mt-5 flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7F7F]" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email"
            className="h-10 rounded-lg border-[#D5E0E0] bg-white pl-10 text-sm text-[#071414] placeholder:text-[#7E9292] focus-visible:ring-[#12494B]"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <select
              aria-label="Filter by role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B] sm:w-40"
            >
              <option value="All roles">All roles</option>
              <option value="Attendee">Attendee</option>
              <option value="Organizer">Organizer</option>
              <option value="Admin">Admin</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>

          <div className="relative">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-9 pl-3.5 text-sm font-medium text-[#071414] outline-none focus:border-[#12494B] sm:w-44"
            >
              <option value="Active and blocked">Active and blocked</option>
              <option value="Active">Active</option>
              <option value="Blocked">Blocked</option>
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-[#5F7373]" />
          </div>
        </div>
      </div>

      {/* USERS TABLE */}
      <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5ECEC] bg-white">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E5ECEC] bg-[#F7FAFA] text-xs font-medium text-[#5F7373]">
              <th className="px-4 py-3 font-medium">User</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Activity</th>
              <th className="px-4 py-3 font-medium">Joined</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 text-right font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5ECEC] text-sm">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="bg-white hover:bg-[#FAFDFD]">
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D8EAE9] text-xs font-bold text-[#12494B]">
                      {user.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-[#071414]">
                        {user.name}
                      </p>
                      <p className="text-xs text-[#6B7F7F]">{user.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <div className="relative w-32">
                    <select
                      aria-label={`Role for ${user.name}`}
                      disabled={user.isSelf}
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user.id, e.target.value as RoleName)
                      }
                      className={cn(
                        "h-9 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-8 pl-3 text-xs font-medium outline-none focus:border-[#12494B]",
                        user.isSelf
                          ? "cursor-not-allowed bg-[#F7FAFA] text-[#8FA3A3]"
                          : "text-[#071414]"
                      )}
                    >
                      <option value="Attendee">Attendee</option>
                      <option value="Organizer">Organizer</option>
                      <option value="Admin">Admin</option>
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#5F7373]" />
                  </div>
                </td>
                <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                  {user.activity}
                </td>
                <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                  {user.joined}
                </td>
                <td className="px-4 py-3.5">
                  {user.status === "Active" ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E8A8] bg-[#EDF5D9] px-2.5 py-0.5 text-xs font-medium text-[#4E6D13]">
                      <Check className="h-3 w-3" />
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2C6C6] bg-[#FDF1F1] px-2.5 py-0.5 text-xs font-medium text-[#B83232]">
                      <Lock className="h-3 w-3" />
                      Blocked
                    </span>
                  )}
                </td>
                <td className="px-4 py-3.5 text-right">
                  {user.isSelf ? (
                    <span className="text-xs font-medium text-[#7E9292]">
                      Your account
                    </span>
                  ) : user.status === "Active" ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleBlock(user.id)}
                      className="h-8 gap-1.5 rounded-lg border-[#E8B4B4] bg-white px-3 text-xs font-semibold text-[#C24141] hover:bg-red-50"
                    >
                      <Lock className="h-3 w-3" />
                      Block
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleBlock(user.id)}
                      className="h-8 rounded-lg border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#071414] hover:bg-gray-50"
                    >
                      Unblock
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FOOTER PAGINATION */}
      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-[#5F7373]">
          Showing 1 to {filteredUsers.length} of 1,284 users
        </p>

        <div className="flex items-center gap-1.5">
          {[1, 2, 3, 4].map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              className={cn(
                "flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border text-xs font-semibold transition-colors",
                currentPage === page
                  ? "border-[#12494B] bg-[#12494B] text-white"
                  : "border-[#D5E0E0] bg-white text-[#071414] hover:bg-gray-50"
              )}
            >
              {page}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(4, p + 1))}
            className="flex h-9 cursor-pointer items-center gap-1 rounded-lg border border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#071414] hover:bg-gray-50"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
