
import { useState } from "react";
import {
  Search,
  Plus,
  Wallet,
  CircleCheck,
  Clock,
  AlertCircle,
  Eye,
  Download,
  Filter,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialPayments = [
  {
    id: 1,
    receiptNo: "REC2026001",
    studentName: "Rahul Das",
    admissionNo: "NDA2026001",
    className: "Class 10",
    amount: 5000,
    date: "2026-12-05",
    method: "UPI",
    status: "Paid",
  },
  {
    id: 2,
    receiptNo: "REC2026002",
    studentName: "Priya Sharma",
    admissionNo: "NDA2026002",
    className: "Class 9",
    amount: 4500,
    date: "2026-12-08",
    method: "Cash",
    status: "Paid",
  },
  {
    id: 3,
    receiptNo: "REC2026003",
    studentName: "Amit Kumar",
    admissionNo: "NDA2026003",
    className: "Class 8",
    amount: 4000,
    date: "2026-12-10",
    method: "Bank Transfer",
    status: "Pending",
  },
  {
    id: 4,
    receiptNo: "REC2026004",
    studentName: "Sneha Roy",
    admissionNo: "NDA2026004",
    className: "Class 10",
    amount: 5000,
    date: "2026-12-12",
    method: "UPI",
    status: "Paid",
  },
  {
    id: 5,
    receiptNo: "REC2026005",
    studentName: "Arjun Mondal",
    admissionNo: "NDA2026005",
    className: "Class 7",
    amount: 3500,
    date: "2026-12-15",
    method: "Cash",
    status: "Overdue",
  },
];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function PaymentList() {
  const navigate = useNavigate();

  const [payments] = useState(initialPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredPayments = payments.filter((payment) => {
    const searchMatch =
      payment.studentName.toLowerCase().includes(search.toLowerCase()) ||
      payment.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
      payment.receiptNo.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All" || payment.status === statusFilter;

    return searchMatch && statusMatch;
  });

  const totalCollected = payments
    .filter((p) => p.status === "Paid")
    .reduce((sum, p) => sum + p.amount, 0);

  const totalPending = payments
    .filter((p) => p.status !== "Paid")
    .reduce((sum, p) => sum + p.amount, 0);

  const summaryCards = [
    {
      title: "Total Collected",
      value: formatCurrency(totalCollected),
      icon: Wallet,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Pending Fees",
      value: formatCurrency(totalPending),
      icon: Clock,
      color: "bg-orange-100 text-orange-600",
    },
    {
      title: "Total Transactions",
      value: payments.length,
      icon: CircleCheck,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Overdue Payments",
      value: payments.filter((p) => p.status === "Overdue").length,
      icon: AlertCircle,
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Payments
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Manage student fees, transactions and payment records.
          </p>
        </div>

        <button
          onClick={() => navigate("/admin/payments/add")}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Payment
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{card.title}</p>

                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.color}`}>
                  <Icon size={22} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-bold text-gray-900">
                {card.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Payment Records */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">
              Payment Records
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              View and manage student transactions.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student or receipt..."
                className="w-full rounded-lg border border-gray-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All Status</option>
              <option value="Paid">Paid</option>
              <option value="Pending">Pending</option>
              <option value="Overdue">Overdue</option>
            </select>

            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
              }}
              className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
            >
              <Filter size={16} />
              Reset
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Receipt No.</th>
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-5 py-4 font-semibold">Class</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Method</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-gray-50">
                  <td className="px-5 py-4 text-sm font-medium text-blue-600">
                    {payment.receiptNo}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-gray-800">
                      {payment.studentName}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {payment.admissionNo}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {payment.className}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-gray-800">
                    {formatCurrency(payment.amount)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {payment.date}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {payment.method}
                  </td>

                  <td className="px-5 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-medium ${
                      payment.status === "Paid"
                        ? "bg-green-100 text-green-700"
                        : payment.status === "Pending"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-red-100 text-red-700"
                    }`}>
                      {payment.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-center">
                    <button
                      onClick={() => navigate(`/admin/payments/${payment.id}`)}
                      title="View Payment"
                      className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-10 text-center text-sm text-gray-500">
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4">
          <p className="text-sm text-gray-500">
            Showing {filteredPayments.length} of {payments.length} transactions
          </p>
        </div>
      </div>
    </div>
  );
}

export default PaymentList;
