import { useEffect, useState } from "react";

import DashboardLayout from "@/components/layout/DashboardLayout";
import SectionHeader from "@/components/dashboard/SectionHeader";

import { getUsers } from "@/services/userService";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>

      <SectionHeader
        title="Users"
        subtitle="Manage all registered users."
      />

      <div className="bg-surface rounded-2xl border border-border-custom mt-6 overflow-hidden shadow-sm">

        {loading ? (

          <div className="p-12 text-center text-text-secondary font-medium">
            <div className="w-8 h-8 border-4 border-slate-200 border-t-primary rounded-full animate-spin mx-auto mb-3" />
            Loading users...
          </div>

        ) : (

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">

              <thead className="bg-slate-50 text-text-secondary text-xs uppercase tracking-wider font-semibold border-b border-border-custom">
                <tr>

                  <th className="text-left px-6 py-4">
                    Name
                  </th>

                  <th className="text-left px-6 py-4">
                    Email
                  </th>

                  <th className="text-left px-6 py-4">
                    Role
                  </th>

                  <th className="text-left px-6 py-4">
                    Active
                  </th>

                  <th className="text-left px-6 py-4">
                    Verified
                  </th>

                </tr>
              </thead>

              <tbody className="divide-y divide-border-custom text-sm text-text-primary">

                {users.map((user) => (

                  <tr
                    key={user.id}
                    className="hover:bg-slate-50/50 transition-colors"
                  >

                    <td className="px-6 py-4 font-semibold">
                      {user.full_name}
                    </td>

                    <td className="px-6 py-4 text-text-secondary">
                      {user.email}
                    </td>

                    <td className="px-6 py-4 capitalize font-medium">
                      {user.role}
                    </td>

                    <td className="px-6 py-4">
                      {user.is_active ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/50">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-600 border border-slate-200/30">
                          Inactive
                        </span>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      {user.is_verified ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/50">
                          Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200/30">
                          Unverified
                        </span>
                      )}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>
          </div>

        )}

      </div>

    </DashboardLayout>
  );
}

export default Users;