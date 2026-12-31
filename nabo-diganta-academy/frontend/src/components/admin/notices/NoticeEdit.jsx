
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

// Demo notice data
const demoNotice = {
  title: "Annual Sports Day 2027",
  noticeId: "NOT-001",
  category: "Events",
  description:
    "This is to inform all students and parents that our school will organize Annual Sports Day. All students are encouraged to participate in different sports activities.",
  publishDate: "2026-12-20",
  expiryDate: "2027-01-20",
  audience: "All",
  status: "Published",
};

function NoticeEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    ...demoNotice,
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Notice title is required";
    }

    if (!formData.noticeId.trim()) {
      newErrors.noticeId = "Notice ID is required";
    }

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!formData.publishDate) {
      newErrors.publishDate = "Publish date is required";
    }

    if (
      formData.expiryDate &&
      formData.expiryDate < formData.publishDate
    ) {
      newErrors.expiryDate =
        "Expiry date cannot be before publish date";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    console.log("Updated Notice ID:", id);
    console.log("Updated Notice Data:", formData);

    alert("Notice updated successfully!");

    navigate("/admin/notices");
  };

  const inputClass =
    "w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-700";

  const errorClass = "mt-1 text-xs text-red-500";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={() => navigate("/admin/notices")}
            className="mb-3 flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600"
          >
            <ArrowLeft size={17} />
            Back to Notices
          </button>

          <h1 className="text-2xl font-bold text-gray-800">
            Edit Notice
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Update the notice information below.
          </p>
        </div>

        <span className="rounded-lg bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          Editing: {formData.noticeId}
        </span>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7"
      >
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* Notice Title */}
          <div className="md:col-span-2">
            <label className={labelClass}>
              Notice Title *
            </label>

            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter notice title"
            />

            {errors.title && (
              <p className={errorClass}>{errors.title}</p>
            )}
          </div>

          {/* Notice ID */}
          <div>
            <label className={labelClass}>
              Notice ID *
            </label>

            <input
              type="text"
              name="noticeId"
              value={formData.noticeId}
              onChange={handleChange}
              className={inputClass}
              placeholder="Enter notice ID"
            />

            {errors.noticeId && (
              <p className={errorClass}>{errors.noticeId}</p>
            )}
          </div>

          {/* Category */}
          <div>
            <label className={labelClass}>
              Category *
            </label>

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
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className={labelClass}>
              Description *
            </label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={6}
              className={inputClass}
              placeholder="Write notice description..."
            />

            {errors.description && (
              <p className={errorClass}>
                {errors.description}
              </p>
            )}
          </div>

          {/* Publish Date */}
          <div>
            <label className={labelClass}>
              Publish Date *
            </label>

            <input
              type="date"
              name="publishDate"
              value={formData.publishDate}
              onChange={handleChange}
              className={inputClass}
            />

            {errors.publishDate && (
              <p className={errorClass}>
                {errors.publishDate}
              </p>
            )}
          </div>

          {/* Expiry Date */}
          <div>
            <label className={labelClass}>
              Expiry Date
            </label>

            <input
              type="date"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              className={inputClass}
            />

            {errors.expiryDate && (
              <p className={errorClass}>
                {errors.expiryDate}
              </p>
            )}
          </div>

          {/* Audience */}
          <div>
            <label className={labelClass}>
              Target Audience
            </label>

            <select
              name="audience"
              value={formData.audience}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="All">All</option>
              <option value="Students">Students</option>
              <option value="Parents">Parents</option>
              <option value="Faculty">Faculty</option>
              <option value="All Students">All Students</option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className={labelClass}>
              Publication Status
            </label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={inputClass}
            >
              <option value="Draft">Draft</option>
              <option value="Published">Published</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-gray-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/admin/notices")}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}

export default NoticeEdit;
