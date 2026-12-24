"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, ChevronDown, ChevronRight, Lock, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KpiCard } from "@/app/components/dashboard/overview-shared";
import { cn } from "@/lib/utils";
import { useSession } from "@/lib/auth-client";
import {
  getAdminUsersAction,
  updateAdminUserAction,
  type AdminUserRecord,
  type AdminUsersResponse,
} from "@/lib/actions/dashboard";

function getInitials(name: string): string {
  const parts = (name || "U").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function UsersPage() {
  const { data: session } = useSession();
  const [usersData, setUsersData] = useState<AdminUsersResponse>({
    users: [],
    stats: { attendees: 0, organizers: 0, admins: 0, blocked: 0, total: 0 },
  });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All roles");
  const [statusFilter, setStatusFilter] = useState("Active and blocked");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const res = await getAdminUsersAction();
      if (!cancelled) {
        setUsersData(res);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return usersData.users.filter((u) => {
      const matchesSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q);
      const matchesRole =
        roleFilter === "All roles" ||
        u.role.toLowerCase() === roleFilter.toLowerCase();
      const matchesStatus =
        statusFilter === "Active and blocked" || u.status === statusFilter;
      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [usersData.users, search, roleFilter, statusFilter]);

  const handleRoleChange = async (
    id: string,
    nextRole: AdminUserRecord["role"]
  ) => {
    const res = await updateAdminUserAction(id, { role: nextRole });
    if (res.error) return;
    setUsersData((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u._id === id ? { ...u, role: nextRole } : u
      ),
    }));
  };

  const handleToggleBlock = async (user: AdminUserRecord) => {
    const nextStatus = user.status === "Active" ? "Blocked" : "Active";
    const res = await updateAdminUserAction(user._id, { status: nextStatus });
    if (res.error) return;
    setUsersData((prev) => ({
      ...prev,
      users: prev.users.map((u) =>
        u._id === user._id ? { ...u, status: nextStatus } : u
      ),
      stats: {
        ...prev.stats,
        blocked:
          nextStatus === "Blocked"
            ? prev.stats.blocked + 1
            : Math.max(0, prev.stats.blocked - 1),
      },
    }));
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
        <KpiCard
          label="Attendees"
          value={loading ? "..." : usersData.stats.attendees.toLocaleString()}
          subtext="Buy tickets"
        />
        <KpiCard
          label="Organizers"
          value={loading ? "..." : usersData.stats.organizers.toLocaleString()}
          subtext="Create events and approve bookings"
        />
        <KpiCard
          label="Admins"
          value={loading ? "..." : usersData.stats.admins.toLocaleString()}
          subtext="Manage the platform"
        />
        <KpiCard
          label="Blocked"
          value={loading ? "..." : usersData.stats.blocked.toLocaleString()}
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
              <option value="attendee">Attendee</option>
              <option value="organizer">Organizer</option>
              <option value="admin">Admin</option>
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
            {loading && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-sm text-[#6B7F7F]"
                >
                  Loading users...
                </td>
              </tr>
            )}

            {!loading &&
              filteredUsers.map((user) => {
                const isSelf =
                  Boolean(session?.user?.email) &&
                  user.email === session?.user?.email;
                const joinedDate = user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString("en-GB", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "—";

                return (
                  <tr key={user._id} className="bg-white hover:bg-[#FAFDFD]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {user.image ? (
                          <img
                            src={user.image}
                            alt={user.name}
                            className="h-9 w-9 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D8EAE9] text-xs font-bold text-[#12494B]">
                            {getInitials(user.name)}
                          </div>
                        )}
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
                          disabled={isSelf}
                          value={user.role}
                          onChange={(e) =>
                            handleRoleChange(
                              user._id,
                              e.target.value as AdminUserRecord["role"]
                            )
                          }
                          className={cn(
                            "h-9 w-full appearance-none rounded-lg border border-[#D5E0E0] bg-white pr-8 pl-3 text-xs font-medium capitalize outline-none focus:border-[#12494B]",
                            isSelf
                              ? "cursor-not-allowed bg-[#F7FAFA] text-[#8FA3A3]"
                              : "text-[#071414]"
                          )}
                        >
                          <option value="attendee">Attendee</option>
                          <option value="organizer">Organizer</option>
                          <option value="admin">Admin</option>
                        </select>
                        <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#5F7373]" />
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                      {isSelf ? "You" : user.activity}
                    </td>
                    <td className="px-4 py-3.5 text-sm text-[#3E5252]">
                      {joinedDate}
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
                      {isSelf ? (
                        <span className="text-xs font-medium text-[#7E9292]">
                          Your account
                        </span>
                      ) : user.status === "Active" ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => handleToggleBlock(user)}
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
                          onClick={() => handleToggleBlock(user)}
                          className="h-8 rounded-lg border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#071414] hover:bg-gray-50"
                        >
                          Unblock
                        </Button>
                      )}
                    </td>
                  </tr>
                );
              })}

            {!loading && filteredUsers.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-sm text-[#6B7F7F]"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* FOOTER PAGINATION */}
      <div className="mt-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-xs text-[#5F7373]">
          Showing {filteredUsers.length === 0 ? 0 : 1} to {filteredUsers.length}{" "}
          of {usersData.stats.total} users
        </p>

        <div className="flex items-center gap-1.5">
          {[1].map((page) => (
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
            disabled
            className="flex h-9 items-center gap-1 rounded-lg border border-[#D5E0E0] bg-white px-3 text-xs font-semibold text-[#8FA3A3]"
          >
            Next
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
