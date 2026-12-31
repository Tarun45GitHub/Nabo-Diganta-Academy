
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

const initialForm = {
  firstName: "",
  lastName: "",
  dateOfBirth: "",
  gender: "",
  email: "",
  phone: "",
  fatherName: "",
  motherName: "",
  guardianPhone: "",
  className: "",
  section: "",
  admissionDate: "",
  address: "",
};

function StudentForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Temporary: save to local state in the next integration step.
    console.log("Student details:", formData);
    alert("Student form submitted successfully!");
    navigate("/admin/students");
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "text-sm font-medium text-gray-700";

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/admin/students")}
          className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50"
        >
          <ArrowLeft size={19} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add Student</h1>
          <p className="mt-1 text-sm text-gray-500">
            Enter the student's information below.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7"
      >
        {/* Personal Details */}
        <section>
          <h2 className="border-b border-gray-100 pb-3 text-lg font-semibold text-gray-800">
            Personal Information
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <label className={labelClass}>
              First Name *
              <input name="firstName" value={formData.firstName} onChange={handleChange} className={inputClass} required />
            </label>

            <label className={labelClass}>
              Last Name *
              <input name="lastName" value={formData.lastName} onChange={handleChange} className={inputClass} required />
            </label>

            <label className={labelClass}>
              Date of Birth *
              <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className={inputClass} required />
            </label>

            <label className={labelClass}>
              Gender *
              <select name="gender" value={formData.gender} onChange={handleChange} className={inputClass} required>
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label className={labelClass}>
              Email Address
              <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClass} />
            </label>

            <label className={labelClass}>
              Phone Number *
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClass} required />
            </label>
          </div>
        </section>

        {/* Parent Details */}
        <section>
          <h2 className="border-b border-gray-100 pb-3 text-lg font-semibold text-gray-800">
            Parent / Guardian Information
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <label className={labelClass}>
              Father's Name *
              <input name="fatherName" value={formData.fatherName} onChange={handleChange} className={inputClass} required />
            </label>

            <label className={labelClass}>
              Mother's Name
              <input name="motherName" value={formData.motherName} onChange={handleChange} className={inputClass} />
            </label>

            <label className={labelClass}>
              Guardian Phone
              <input type="tel" name="guardianPhone" value={formData.guardianPhone} onChange={handleChange} className={inputClass} />
            </label>
          </div>
        </section>

        {/* Academic Details */}
        <section>
          <h2 className="border-b border-gray-100 pb-3 text-lg font-semibold text-gray-800">
            Academic Information
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <label className={labelClass}>
              Class *
              <select name="className" value={formData.className} onChange={handleChange} className={inputClass} required>
                <option value="">Select class</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={`Class ${i + 1}`}>
                    Class {i + 1}
                  </option>
                ))}
              </select>
            </label>

            <label className={labelClass}>
              Section *
              <select name="section" value={formData.section} onChange={handleChange} className={inputClass} required>
                <option value="">Select section</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
            </label>

            <label className={labelClass}>
              Admission Date *
              <input type="date" name="admissionDate" value={formData.admissionDate} onChange={handleChange} className={inputClass} required />
            </label>
          </div>
        </section>

        {/* Address */}
        <section>
          <h2 className="border-b border-gray-100 pb-3 text-lg font-semibold text-gray-800">
            Address Information
          </h2>

          <label className={`mt-5 block ${labelClass}`}>
            Full Address *
            <textarea
              name="address"
              value={formData.address}
              onChange={handleChange}
              rows={3}
              className={inputClass}
              required
            />
          </label>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/admin/students")}
            className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Save size={17} />
            Save Student
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;
