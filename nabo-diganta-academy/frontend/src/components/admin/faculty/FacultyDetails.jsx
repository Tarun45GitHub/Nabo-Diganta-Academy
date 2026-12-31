
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  CalendarDays,
  MapPin,
  UserRound,
} from "lucide-react";

const demoFaculty = {
  name: "Ananya Sharma",
  employeeId: "FAC-001",
  email: "ananya@nda.edu",
  phone: "9876543210",
  gender: "Female",
  dob: "1992-05-14",
  subject: "Mathematics",
  qualification: "M.Sc Mathematics",
  experience: "8 Years",
  joiningDate: "2022-06-15",
  employmentType: "Full-time",
  status: "Active",
  address: "Kolkata, West Bengal, India",
};

function FacultyDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Temporary demo data. Later, fetch the faculty record using ID.
  const faculty = demoFaculty;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={() => navigate("/admin/faculty")}
            className="mb-3 flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Faculty
          </button>

          <h1 className="text-2xl font-bold text-gray-800">
            Faculty Details
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            View complete faculty information.
          </p>
        </div>

        <button
          onClick={() => navigate(`/admin/faculty/${id}/edit`)}
          className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Pencil size={17} />
          Edit Faculty
        </button>
      </div>

      {/* Profile Card */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-blue-700">
            <UserRound size={38} />
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-gray-800">
              {faculty.name}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {faculty.employeeId} · {faculty.subject}
            </p>

            <span
              className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                faculty.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-orange-100 text-orange-700"
              }`}
            >
              {faculty.status}
            </span>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <InfoSection title="Personal Information">
        <InfoItem icon={UserRound} label="Full Name" value={faculty.name} />
        <InfoItem icon={Mail} label="Email Address" value={faculty.email} />
        <InfoItem icon={Phone} label="Phone Number" value={faculty.phone} />
        <InfoItem icon={UserRound} label="Gender" value={faculty.gender} />
        <InfoItem icon={CalendarDays} label="Date of Birth" value={faculty.dob} />
        <InfoItem icon={MapPin} label="Address" value={faculty.address} />
      </InfoSection>

      {/* Professional Information */}
      <InfoSection title="Professional Information">
        <InfoItem
          icon={Briefcase}
          label="Employee ID"
          value={faculty.employeeId}
        />
        <InfoItem
          icon={GraduationCap}
          label="Subject / Department"
          value={faculty.subject}
        />
        <InfoItem
          icon={GraduationCap}
          label="Qualification"
          value={faculty.qualification}
        />
        <InfoItem
          icon={Briefcase}
          label="Experience"
          value={faculty.experience}
        />
        <InfoItem
          icon={CalendarDays}
          label="Joining Date"
          value={faculty.joiningDate}
        />
        <InfoItem
          icon={Briefcase}
          label="Employment Type"
          value={faculty.employmentType}
        />
      </InfoSection>
    </div>
  );
}

function InfoSection({ title, children }) {
  return (
    <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
      <h3 className="mb-5 border-b border-gray-100 pb-3 font-semibold text-gray-800">
        {title}
      </h3>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {children}
      </div>
    </section>
  );
}

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
        <Icon size={18} />
      </div>

      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-gray-800">
          {value || "—"}
        </p>
      </div>
    </div>
  );
}

export default FacultyDetails;
