
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Wallet } from "lucide-react";

const initialForm = {
  studentName: "",
  admissionNo: "",
  className: "",
  feeType: "",
  amount: "",
  paymentDate: new Date().toISOString().split("T")[0],
  paymentMethod: "",
  transactionId: "",
  remarks: "",
};

function PaymentForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Payment details:", formData);
    alert("Payment recorded successfully!");
    navigate("/admin/payments");
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "text-sm font-medium text-gray-700";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate("/admin/payments")}
          className="rounded-lg border border-gray-200 p-2 hover:bg-gray-50"
        >
          <ArrowLeft size={19} />
        </button>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Add Payment
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Record a new student fee payment.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Student Information */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="border-b border-gray-100 pb-4 text-lg font-semibold text-gray-800">
            Student Information
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <label className={labelClass}>
              Student Name *
              <input
                name="studentName"
                value={formData.studentName}
                onChange={handleChange}
                placeholder="Enter student name"
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Admission Number *
              <input
                name="admissionNo"
                value={formData.admissionNo}
                onChange={handleChange}
                placeholder="NDA2026001"
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Class *
              <select
                name="className"
                value={formData.className}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select class</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={`Class ${i + 1}`}>
                    Class {i + 1}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {/* Payment Information */}
        <section className="rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-4">
            <Wallet size={20} className="text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-800">
              Payment Information
            </h2>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            <label className={labelClass}>
              Fee Type *
              <select
                name="feeType"
                value={formData.feeType}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select fee type</option>
                <option value="Admission Fee">Admission Fee</option>
                <option value="Tuition Fee">Tuition Fee</option>
                <option value="Examination Fee">Examination Fee</option>
                <option value="Library Fee">Library Fee</option>
                <option value="Transport Fee">Transport Fee</option>
                <option value="Other">Other</option>
              </select>
            </label>

            <label className={labelClass}>
              Amount (₹) *
              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                min="1"
                step="0.01"
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Payment Date *
              <input
                type="date"
                name="paymentDate"
                value={formData.paymentDate}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </label>

            <label className={labelClass}>
              Payment Method *
              <select
                name="paymentMethod"
                value={formData.paymentMethod}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select method</option>
                <option value="Cash">Cash</option>
                <option value="UPI">UPI</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cheque">Cheque</option>
                <option value="Card">Card</option>
              </select>
            </label>

            <label className={labelClass}>
              Transaction / Reference ID
              <input
                name="transactionId"
                value={formData.transactionId}
                onChange={handleChange}
                placeholder="Enter transaction ID"
                className={inputClass}
              />
            </label>
          </div>

          <label className={`mt-5 block ${labelClass}`}>
            Remarks
            <textarea
              name="remarks"
              value={formData.remarks}
              onChange={handleChange}
              rows={3}
              placeholder="Optional payment notes..."
              className={inputClass}
            />
          </label>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate("/admin/payments")}
            className="rounded-lg border border-gray-200 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
          >
            <Save size={17} />
            Save Payment
          </button>
        </div>
      </form>
    </div>
  );
}

export default PaymentForm;
