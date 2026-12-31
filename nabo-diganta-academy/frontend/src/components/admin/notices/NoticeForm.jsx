
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Send } from "lucide-react";

const initialForm = {
  title: "",
  noticeId: "",
  category: "General",
  description: "",
  publishDate: "",
  expiryDate: "",
  audience: "All",
  status: "Draft",
};

function NoticeForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Notice Data:", formData);

    alert("Notice created successfully!");

    navigate("/admin/notices");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <button
          onClick={() => navigate("/admin/notices")}
          className="mb-3 flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
        >
          <ArrowLeft size={17} />
          Back to Notices
        </button>

        <h1 className="text-2xl font-bold text-gray-800">
          Create Notice
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Create a new school announcement.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        {/* Basic Information */}
        <section>
          <h2 className="mb-5 border-b border-gray-100 pb-3 font-semibold text-gray-800">
            Notice Information
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Notice Title" required>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter notice title"
                className={inputClass}
                required
              />
            </Field>

            <Field label="Notice ID" required>
              <input
                name="noticeId"
                value={formData.noticeId}
                onChange={handleChange}
                placeholder="Example: NOT-006"
                className={inputClass}
                required
              />
            </Field>

            <Field label="Category" required>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="General">General</option>
                <option value="Events">Events</option>
                <option value="Holiday">Holiday</option>
                <option value="Examination">Examination</option>
                <option value="Meeting">Meeting</option>
                <option value="Admission">Admission</option>
                <option value="Academic">Academic</option>
              </select>
            </Field>

            <Field label="Target Audience" required>
              <select
                name="audience"
                value={formData.audience}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="All">Everyone</option>
                <option value="Students">Students</option>
                <option value="Parents">Parents</option>
                <option value="Faculty">Faculty</option>
                <option value="All Students">All Students</option>
              </select>
            </Field>

            <Field label="Publish Date" required>
              <input
                type="date"
                name="publishDate"
                value={formData.publishDate}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </Field>

            <Field label="Expiry Date">
              <input
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        {/* Description */}
        <section>
          <h2 className="mb-5 border-b border-gray-100 pb-3 font-semibold text-gray-800">
            Notice Content
          </h2>

          <Field label="Description" required>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="7"
              placeholder="Write the complete notice here..."
              className={inputClass}
              required
            />
          </Field>
        </section>

        {/* Publishing */}
        <section>
          <h2 className="mb-5 border-b border-gray-100 pb-3 font-semibold text-gray-800">
            Publishing Settings
          </h2>

          <Field label="Notice Status">
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Draft">Save as Draft</option>
              <option value="Published">Publish Notice</option>
            </select>
          </Field>

          <p className="mt-2 text-xs text-gray-500">
            Draft notices are not published. Published notices can be shown
            on the public school website once connected.
          </p>
        </section>

        {/* Actions */}
        <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
          <button
            type="button"
            onClick={() => navigate("/admin/notices")}
            className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            {formData.status === "Published" ? (
              <Send size={17} />
            ) : (
              <Save size={17} />
            )}
            {formData.status === "Published" ? "Publish Notice" : "Save Draft"}
          </button>
        </div>
      </form>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

export default NoticeForm;
