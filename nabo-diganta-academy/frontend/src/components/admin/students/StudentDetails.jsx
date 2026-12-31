
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  User,
  Phone,
  Mail,
  GraduationCap,
  Calendar,
  MapPin,
  Users,
} from "lucide-react";

const demoStudent = {
  id: 1,
  name: "Rahul Das",
  admissionNo: "NDA2026001",
  className: "Class 10",
  section: "A",
  status: "Active",
  dateOfBirth: "2009-05-15",
  gender: "Male",
  email: "rahul@example.com",
  phone: "9876543210",
  fatherName: "Sanjay Das",
  motherName: "Sunita Das",
  guardianPhone: "9876543211",
  admissionDate: "2026-04-05",
  address: "Ghatal, Paschim Medinipur, West Bengal",
};

function InfoItem({ icon: Icon, label, value }) {
  return (
    <div className="flex gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
        <Icon size={19} />
      </div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="mt-1 text-sm font-medium text-gray-800">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  );
}

function StudentDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  // Temporary demo data until we connect the API.
  const student = { ...demoStudent, id };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/students")}
            className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50"
          >
            <ArrowLeft size={19} />
          </button>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Student Profile
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              View complete student information.
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate(`/admin/students/${id}/edit`)}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
        >
          <Pencil size={17} />
          Edit Student
        </button>
      </div>

      {/* Profile Card */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex flex-col items-center gap-5 sm:flex-row">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-3xl font-bold text-blue-700">
            {student.name.charAt(0)}
          </div>

          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold text-gray-900">
              {student.name}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Admission No: {student.admissionNo}
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2 sm:justify-start">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                {student.className} - {student.section}
              </span>
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                {student.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
          <User className="text-blue-600" size={20} />
          <h2 className="font-semibold text-gray-900">
            Personal Information
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem icon={User} label="Full Name" value={student.name} />
          <InfoItem icon={Calendar} label="Date of Birth" value={student.dateOfBirth} />
          <InfoItem icon={User} label="Gender" value={student.gender} />
          <InfoItem icon={Mail} label="Email Address" value={student.email} />
          <InfoItem icon={Phone} label="Phone Number" value={student.phone} />
          <InfoItem icon={Calendar} label="Admission Date" value={student.admissionDate} />
        </div>
      </div>

      {/* Parent Information */}
      <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
          <Users className="text-blue-600" size={20} />
          <h2 className="font-semibold text-gray-900">
            Parent / Guardian Information
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <InfoItem icon={User} label="Father's Name" value={student.fatherName} />
          <InfoItem icon={User} label="Mother's Name" value={student.motherName} />
          <InfoItem icon={Phone} label="Guardian Phone" value={student.guardianPhone} />
        </div>
      </div>

      {/* Academic and Address Information */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
            <GraduationCap className="text-blue-600" size={20} />
            <h2 className="font-semibold text-gray-900">
              Academic Information
            </h2>
          </div>

          <InfoItem icon={GraduationCap} label="Class" value={student.className} />
          <div className="mt-5">
            <InfoItem icon={User} label="Section" value={student.section} />
          </div>
          <div className="mt-5">
            <InfoItem icon={Calendar} label="Admission Number" value={student.admissionNo} />
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center gap-2 border-b border-gray-100 pb-4">
            <MapPin className="text-blue-600" size={20} />
            <h2 className="font-semibold text-gray-900">
              Address Information
            </h2>
          </div>

          <InfoItem icon={MapPin} label="Full Address" value={student.address} />
        </div>
      </div>
    </div>
  );
}

export default StudentDetails;
