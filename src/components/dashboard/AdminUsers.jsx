"use client";

import { useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "react-hot-toast";
import { ShieldCheck, ShieldBan, Users, Search } from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/admin/users`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Failed to load users");
      }

      setUsers(result.users || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleBlock = async (user) => {
    try {
      const tokenResult = await authClient.token();
      const token = tokenResult.data?.token;

      const res = await fetch(`${API_URL}/api/admin/users/${user._id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          isBlocked: !user.isBlocked,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.message || "Status update failed");
      }

      toast.success(result.message);
      fetchUsers();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase();

    return (
      user.name?.toLowerCase().includes(searchText) ||
      user.email?.toLowerCase().includes(searchText) ||
      user.role?.toLowerCase().includes(searchText)
    );
  });

  return (
    <div className="min-h-screen bg-[#fffaf2] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-[#e74725]">
            ADMINISTRATION
          </p>

          <h1 className="text-3xl font-bold text-[#29211d]">User Management</h1>

          <p className="mt-2 text-[#786b63]">
            Manage customers and vendors on PizzaHub.
          </p>
        </div>

        <div className="mb-6 flex flex-col gap-4 rounded-2xl border border-orange-100 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-orange-50 p-3 text-[#e74725]">
              <Users size={24} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Total Users</p>
              <h2 className="text-2xl font-bold text-[#29211d]">
                {users.length}
              </h2>
            </div>
          </div>

          <div className="relative w-full sm:max-w-sm">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search by name, email or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-orange-100 py-3 pl-10 pr-4 outline-none focus:border-[#e74725]"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-orange-100 bg-white shadow-sm">
          {loading ? (
            <p className="p-10 text-center text-gray-500">Loading users...</p>
          ) : filteredUsers.length === 0 ? (
            <p className="p-10 text-center text-gray-500">No users found.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-[#fff7ef] text-sm text-[#51443d]">
                  <tr>
                    <th className="px-5 py-4">User</th>
                    <th className="px-5 py-4">Role</th>
                    <th className="px-5 py-4">Subscription</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-orange-50">
                  {filteredUsers.map((user) => (
                    <tr key={user._id}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={
                              user.image ||
                              "https://ui-avatars.com/api/?name=User"
                            }
                            alt={user.name || "User"}
                            className="h-11 w-11 rounded-full object-cover"
                          />

                          <div>
                            <p className="font-semibold text-[#29211d]">
                              {user.name || "Unnamed User"}
                            </p>
                            <p className="text-sm text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold capitalize text-[#b94b2c]">
                          {user.role || "customer"}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm capitalize text-gray-600">
                        {user.subscriptionPlan || "Free"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            user.isBlocked
                              ? "bg-red-50 text-red-600"
                              : "bg-green-50 text-green-700"
                          }`}
                        >
                          {user.isBlocked ? "Blocked" : "Active"}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {user.role !== "admin" && (
                          <button
                            onClick={() => handleBlock(user)}
                            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                              user.isBlocked
                                ? "bg-green-50 text-green-700 hover:bg-green-100"
                                : "bg-red-50 text-red-600 hover:bg-red-100"
                            }`}
                          >
                            {user.isBlocked ? (
                              <>
                                <ShieldCheck size={16} />
                                Unblock
                              </>
                            ) : (
                              <>
                                <ShieldBan size={16} />
                                Block
                              </>
                            )}
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
