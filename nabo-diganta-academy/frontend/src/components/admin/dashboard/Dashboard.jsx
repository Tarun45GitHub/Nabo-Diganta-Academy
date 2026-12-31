
import {
  Users,
  GraduationCap,
  Bell,
  Wallet,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Students",
    value: "1,250",
    change: "+12.5%",
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Total Faculty",
    value: "48",
    change: "+4.2%",
    icon: GraduationCap,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Active Notices",
    value: "12",
    change: "+2.0%",
    icon: Bell,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Fees Collected",
    value: "₹8,45,000",
    change: "+8.4%",
    icon: Wallet,
    color: "bg-green-100 text-green-600",
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's what's happening at your academy.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-500">
                  {item.title}
                </p>

                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon size={23} />
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-bold text-gray-900">
                {item.value}
              </h2>

              <p className="mt-3 flex items-center gap-1 text-xs text-gray-500">
                <TrendingUp size={14} className="text-green-600" />
                <span className="font-semibold text-green-600">
                  {item.change}
                </span>
                from last month
              </p>
            </div>
          );
        })}
      </div>

      {/* Temporary Content */}
      <div className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-800">
          Dashboard Analytics
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Student enrollment and fee collection charts will be added next.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
