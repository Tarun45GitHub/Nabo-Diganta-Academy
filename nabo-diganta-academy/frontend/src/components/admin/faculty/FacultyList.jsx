
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Users,
  UserCheck,
  UserX,
  Filter,
} from "lucide-react";

const initialFaculty = [
  {
    id: 1,
    name: "Ananya Sharma",
    employeeId: "FAC-001",
    email: "ananya@nda.edu",
    phone: "9876543210",
    subject: "Mathematics",
    qualification: "M.Sc Mathematics",
    joiningDate: "2022-06-15",
    status: "Active",
  },
  {
    id: 2,
    name: "Rahul Sen",
    employeeId: "FAC-002",
    email: "rahul@nda.edu",
    phone: "9876543211",
    subject: "Physics",
    qualification: "M.Sc Physics",
    joiningDate: "2021-04-10",
    status: "Active",
  },
  {
    id: 3,
    name: "Priya Das",
    employeeId: "FAC-003",
    email: "priya@nda.edu",
    phone: "9876543212",
    subject: "English",
    qualification: "M.A English",
    joiningDate: "2023-01-05",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Amit Roy",
    employeeId: "FAC-004",
    email: "amit@nda.edu",
    phone: "9876543213",
    subject: "Computer Science",
    qualification: "MCA",
    joiningDate: "2020-08-20",
    status: "Active",
  },
  {
    id: 5,
    name: "Sneha Paul",
    employeeId: "FAC-005",
    email: "sneha@nda.edu",
    phone: "9876543214",
    subject: "Biology",
    qualification: "M.Sc Biology",
    joiningDate: "2024-02-12",
    status: "Active",
  },
];

function FacultyList() {
  const navigate = useNavigate();

  const [faculty, setFaculty] = useState(initialFaculty);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredFaculty = faculty.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(search.toLowerCase()) ||
      member.employeeId.toLowerCase().includes(search.toLowerCase()) ||
      member.subject.toLowerCase().includes(search.toLowerCase()) ||
      member.email.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || member.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const activeCount = faculty.filter(
    (member) => member.status === "Active"
  ).length;

  const inactiveCount = faculty.filter(
    (member) => member.status === "Inactive"
  ).length;

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this faculty member?"
    );

    if (confirmed) {
      setFaculty((prev) => prev.filter((member) => member.id !== id));
    }
  };

  const stats = [
    {
      title: "Total Faculty",
      value: faculty.length,
      icon: Users,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Active Faculty",
      value: activeCount,
      icon: UserCheck,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Inactive Faculty",
      value: inactiveCount,
      icon: UserX,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Faculty Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage your school's faculty members.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/faculty/add")}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Faculty
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="flex items-center gap-4 rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className={`rounded-xl p-3 ${stat.color}`}>
                <Icon size={23} />
              </div>

              <div>
                <p className="text-sm text-gray-500">{stat.title}</p>
                <h2 className="mt-1 text-2xl font-bold text-gray-800">
                  {stat.value}
                </h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Search and Filter */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm md:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by name, ID, subject or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-400" />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setStatusFilter("All");
            }}
            className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Faculty Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4">Faculty Member</th>
                <th className="px-6 py-4">Employee ID</th>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Qualification</th>
                <th className="px-6 py-4">Phone</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredFaculty.length > 0 ? (
                filteredFaculty.map((member) => (
                  <tr
                    key={member.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-gray-800">
                          {member.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {member.email}
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {member.employeeId}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {member.subject}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {member.qualification}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {member.phone}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          member.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() =>
                            navigate(`/admin/faculty/${member.id}`)
                          }
                          title="View Faculty"
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() =>
                            navigate(`/admin/faculty/${member.id}/edit`)
                          }
                          title="Edit Faculty"
                          className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(member.id)}
                          title="Delete Faculty"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="px-6 py-12 text-center text-sm text-gray-500"
                  >
                    No faculty members found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-6 py-4 text-sm text-gray-500">
          Showing {filteredFaculty.length} of {faculty.length} faculty members
        </div>
      </div>
    </div>
  );
}

export default FacultyList;
