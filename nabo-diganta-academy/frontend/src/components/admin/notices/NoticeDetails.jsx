
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  CalendarDays,
  Users,
  Tag,
  FileText,
  Clock,
} from "lucide-react";

const demoNotice = {
  noticeId: "NOT-001",
  title: "Annual Sports Day 2027",
  category: "Events",
  description:
    "We are pleased to announce that our Annual Sports Day will be organized at Nabo-Diganta Academy. All students are encouraged to participate in different sports activities. Students should contact their class teachers for registration and further information.",
  publishDate: "2026-12-20",
  expiryDate: "2027-01-15",
  audience: "All Students",
  status: "Published",
};

function NoticeDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Temporary demo data. Later, fetch the notice using its ID.
  const notice = demoNotice;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate("/admin/notices")}
            className="mb-3 flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Notices
          </button>

          <h1 className="text-2xl font-bold text-gray-800">
            Notice Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View complete announcement information.
          </p>
        </div>

        <button
          onClick={() => navigate(`/admin/notices/${id}/edit`)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Pencil size={17} />
          Edit Notice
        </button>
      </div>

      {/* Notice Card */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        {/* Notice Header */}
        <div className="border-b border-gray-100 bg-blue-50/60 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              {notice.category}
            </span>

            <span
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                notice.status === "Published"
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              {notice.status}
            </span>
          </div>

          <h2 className="mt-5 text-2xl font-bold text-gray-800 sm:text-3xl">
            {notice.title}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Notice ID: {notice.noticeId}
          </p>
        </div>

        {/* Notice Information */}
        <div className="grid gap-5 border-b border-gray-100 p-6 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem
            icon={CalendarDays}
            label="Publish Date"
            value={notice.publishDate}
          />

          <InfoItem
            icon={Clock}
            label="Expiry Date"
            value={notice.expiryDate}
          />

          <InfoItem
            icon={Users}
            label="Target Audience"
            value={notice.audience}
          />

          <InfoItem
            icon={Tag}
            label="Category"
            value={notice.category}
          />
        </div>

        {/* Notice Content */}
        <div className="p-6 sm:p-8">
          <div className="mb-5 flex items-center gap-2">
            <FileText size={19} className="text-blue-600" />
            <h3 className="font-semibold text-gray-800">
              Notice Content
            </h3>
          </div>

          <p className="whitespace-pre-line text-sm leading-8 text-gray-600">
            {notice.description}
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 bg-gray-50 px-6 py-4">
          <p className="text-xs text-gray-500">
            Nabo-Diganta Academy · School Administration
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
        <Icon size={18} />
      </div>

      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-medium text-gray-800">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

export default NoticeDetails;
