
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

const demoFaculty = {
  name: "Ananya Sharma",
  employeeId: "FAC-001",
  email: "ananya@nda.edu",
  phone: "9876543210",
  gender: "Female",
  dob: "1992-05-14",
  subject: "Mathematics",
  qualification: "M.Sc Mathematics",
  experience: "8",
  joiningDate: "2022-06-15",
  employmentType: "Full-time",
  address: "Kolkata, West Bengal, India",
  status: "Active",
};

function FacultyEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState(demoFaculty);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Updated Faculty ID:", id);
    console.log("Updated Faculty Data:", formData);

    alert("Faculty information updated successfully!");

    navigate(`/admin/faculty/${id}`);
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => navigate(`/admin/faculty/${id}`)}
          className="mb-3 flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Faculty Details
        </button>

        <h1 className="text-2xl font-bold text-gray-800">
          Edit Faculty
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Update faculty personal and professional information.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        {/* Personal Information */}
        <section>
          <h2 className="mb-5 border-b border-gray-100 pb-3 font-semibold text-gray-800">
            Personal Information
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Full Name">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Employee ID">
              <input
                name="employeeId"
                value={formData.employeeId}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Email Address">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Phone Number">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Gender">
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </Field>

            <Field label="Date of Birth">
              <input
                type="date"
                name="dob"
                value={formData.dob}
                onChange={handleChange}
                className={inputClass}
              />
            </Field>

            <Field label="Address">
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows="3"
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        {/* Professional Information */}
        <section>
          <h2 className="mb-5 border-b border-gray-100 pb-3 font-semibold text-gray-800">
            Professional Information
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Subject / Department">
              <input
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Qualification">
              <input
                name="qualification"
                value={formData.qualification}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Experience (Years)">
              <input
                type="number"
                min="0"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                className={inputClass}
              />
            </Field>

            <Field label="Joining Date">
              <input
                type="date"
                name="joiningDate"
                value={formData.joiningDate}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Employment Type">
              <select
                name="employmentType"
                value={formData.employmentType}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Visiting">Visiting</option>
              </select>
            </Field>

            <Field label="Status">
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </Field>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
          <button
            type="button"
            onClick={() => navigate(`/admin/faculty/${id}`)}
            className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Save size={17} />
            Update Faculty
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      {children}
    </div>
  );
}

export default FacultyEdit;
