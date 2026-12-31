
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  Plus,
  Eye,
  Pencil,
  Trash2,
  Bell,
  FileText,
  Send,
  Clock,
  Filter,
} from "lucide-react";

const initialNotices = [
  {
    id: 1,
    noticeId: "NOT-001",
    title: "Annual Sports Day 2027",
    category: "Events",
    description: "Annual sports day will be organized for all students.",
    publishDate: "2026-12-20",
    expiryDate: "2027-01-15",
    status: "Published",
    audience: "All Students",
  },
  {
    id: 2,
    noticeId: "NOT-002",
    title: "Winter Vacation Announcement",
    category: "Holiday",
    description: "School will remain closed during winter vacation.",
    publishDate: "2026-12-22",
    expiryDate: "2027-01-05",
    status: "Published",
    audience: "All",
  },
  {
    id: 3,
    noticeId: "NOT-003",
    title: "Unit Test Examination Schedule",
    category: "Examination",
    description: "The unit test examination schedule is available.",
    publishDate: "2026-12-25",
    expiryDate: "2027-01-20",
    status: "Draft",
    audience: "Students",
  },
  {
    id: 4,
    noticeId: "NOT-004",
    title: "Parent Teacher Meeting",
    category: "Meeting",
    description: "Parents are requested to attend the meeting.",
    publishDate: "2026-12-18",
    expiryDate: "2027-01-10",
    status: "Published",
    audience: "Parents",
  },
  {
    id: 5,
    noticeId: "NOT-005",
    title: "Fee Submission Reminder",
    category: "General",
    description: "Please submit pending fees before the due date.",
    publishDate: "2026-12-28",
    expiryDate: "2027-01-10",
    status: "Draft",
    audience: "Parents",
  },
];

function NoticeList() {
  const navigate = useNavigate();

  const [notices, setNotices] = useState(initialNotices);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const filteredNotices = notices.filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(search.toLowerCase()) ||
      notice.noticeId.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || notice.status === statusFilter;

    const matchesCategory =
      categoryFilter === "All" || notice.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const publishedCount = notices.filter(
    (notice) => notice.status === "Published"
  ).length;

  const draftCount = notices.filter(
    (notice) => notice.status === "Draft"
  ).length;

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this notice?"
    );

    if (confirmed) {
      setNotices((prev) => prev.filter((notice) => notice.id !== id));
    }
  };

  const toggleStatus = (id) => {
    setNotices((prev) =>
      prev.map((notice) =>
        notice.id === id
          ? {
              ...notice,
              status:
                notice.status === "Published" ? "Draft" : "Published",
            }
          : notice
      )
    );
  };

  const stats = [
    {
      title: "Total Notices",
      value: notices.length,
      icon: FileText,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Published",
      value: publishedCount,
      icon: Send,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Drafts",
      value: draftCount,
      icon: Clock,
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Notice Management
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Create and manage school announcements and notices.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/notices/add")}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Notice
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

      {/* Search and Filters */}
      <div className="flex flex-col gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm lg:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by notice title or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Filter size={18} className="text-gray-400" />

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Categories</option>
            <option value="Events">Events</option>
            <option value="Holiday">Holiday</option>
            <option value="Examination">Examination</option>
            <option value="Meeting">Meeting</option>
            <option value="General">General</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Status</option>
            <option value="Published">Published</option>
            <option value="Draft">Draft</option>
          </select>

          <button
            onClick={() => {
              setSearch("");
              setStatusFilter("All");
              setCategoryFilter("All");
            }}
            className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Notice Table */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
              <tr>
                <th className="px-6 py-4">Notice</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Publish Date</th>
                <th className="px-6 py-4">Expiry Date</th>
                <th className="px-6 py-4">Audience</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredNotices.length > 0 ? (
                filteredNotices.map((notice) => (
                  <tr key={notice.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <p className="font-medium text-gray-800">
                        {notice.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {notice.noticeId}
                      </p>
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {notice.category}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {notice.publishDate}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {notice.expiryDate}
                    </td>

                    <td className="px-6 py-4 text-sm text-gray-600">
                      {notice.audience}
                    </td>

                    <td className="px-6 py-4">
                      <button
                        onClick={() => toggleStatus(notice.id)}
                        title="Toggle notice status"
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          notice.status === "Published"
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {notice.status}
                      </button>
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() =>
                            navigate(`/admin/notices/${notice.id}`)
                          }
                          title="View Notice"
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Eye size={17} />
                        </button>

                        <button
                          onClick={() =>
                            navigate(`/admin/notices/${notice.id}/edit`)
                          }
                          title="Edit Notice"
                          className="rounded-lg p-2 text-amber-600 hover:bg-amber-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(notice.id)}
                          title="Delete Notice"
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
                    <Bell className="mx-auto mb-2 text-gray-400" size={28} />
                    No notices found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-6 py-4 text-sm text-gray-500">
          Showing {filteredNotices.length} of {notices.length} notices
        </div>
      </div>
    </div>
  );
}

export default NoticeList;
