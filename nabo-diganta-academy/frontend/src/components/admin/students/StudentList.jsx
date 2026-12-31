
import { useState } from "react";
import {
    Search,
    Plus,
    Eye,
    Pencil,
    Trash2,
    Filter,
    Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const initialStudents = [
    {
        id: 1,
        name: "Rahul Das",
        admissionNo: "NDA2026001",
        className: "Class 10",
        section: "A",
        phone: "9876543210",
        status: "Active",
    },
    {
        id: 2,
        name: "Priya Sharma",
        admissionNo: "NDA2026002",
        className: "Class 9",
        section: "B",
        phone: "9876543211",
        status: "Active",
    },
    {
        id: 3,
        name: "Amit Kumar",
        admissionNo: "NDA2026003",
        className: "Class 8",
        section: "A",
        phone: "9876543212",
        status: "Inactive",
    },
    {
        id: 4,
        name: "Sneha Roy",
        admissionNo: "NDA2026004",
        className: "Class 10",
        section: "B",
        phone: "9876543213",
        status: "Active",
    },
    {
        id: 5,
        name: "Arjun Mondal",
        admissionNo: "NDA2026005",
        className: "Class 7",
        section: "A",
        phone: "9876543214",
        status: "Active",
    },
];

function StudentList() {
    const [students, setStudents] = useState(initialStudents);
    const [search, setSearch] = useState("");
    const [classFilter, setClassFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");
    const navigate = useNavigate();

    const filteredStudents = students.filter((student) => {
        const searchMatch =
            student.name.toLowerCase().includes(search.toLowerCase()) ||
            student.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
            student.phone.includes(search);

        const classMatch =
            classFilter === "All" || student.className === classFilter;

        const statusMatch =
            statusFilter === "All" || student.status === statusFilter;

        return searchMatch && classMatch && statusMatch;
    });

    const handleDelete = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (confirmed) {
            setStudents((prev) => prev.filter((student) => student.id !== id));
        }
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Students
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage student records, admissions and information.
                    </p>
                </div>

                <button
                    onClick={() => navigate("/admin/students/add")}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                    <Plus size={18} />
                    Add Student
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500">Total Students</p>
                        <Users className="text-blue-600" size={22} />
                    </div>
                    <h2 className="mt-3 text-2xl font-bold text-gray-900">
                        {students.length}
                    </h2>
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">Active Students</p>
                    <h2 className="mt-3 text-2xl font-bold text-green-600">
                        {students.filter((s) => s.status === "Active").length}
                    </h2>
                </div>

                <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                    <p className="text-sm text-gray-500">Inactive Students</p>
                    <h2 className="mt-3 text-2xl font-bold text-orange-600">
                        {students.filter((s) => s.status === "Inactive").length}
                    </h2>
                </div>
            </div>

            {/* Student Table */}
            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">

                {/* Search and Filters */}
                <div className="flex flex-col gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center lg:justify-between">
                    <div className="relative w-full lg:max-w-md">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />
                        <input
                            type="text"
                            placeholder="Search name, admission no. or phone..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <select
                            value={classFilter}
                            onChange={(e) => setClassFilter(e.target.value)}
                            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                        >
                            <option value="All">All Classes</option>
                            <option value="Class 7">Class 7</option>
                            <option value="Class 8">Class 8</option>
                            <option value="Class 9">Class 9</option>
                            <option value="Class 10">Class 10</option>
                        </select>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                        >
                            <option value="All">All Status</option>
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                        </select>

                        <button
                            onClick={() => {
                                setSearch("");
                                setClassFilter("All");
                                setStatusFilter("All");
                            }}
                            className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-600 hover:bg-gray-50"
                        >
                            <Filter size={16} />
                            Reset
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                        <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4 font-semibold">Student</th>
                                <th className="px-5 py-4 font-semibold">Admission No.</th>
                                <th className="px-5 py-4 font-semibold">Class</th>
                                <th className="px-5 py-4 font-semibold">Phone</th>
                                <th className="px-5 py-4 font-semibold">Status</th>
                                <th className="px-5 py-4 text-center font-semibold">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-gray-100">
                            {filteredStudents.map((student) => (
                                <tr key={student.id} className="transition hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                                                {student.name.charAt(0)}
                                            </div>
                                            <span className="text-sm font-semibold text-gray-800">
                                                {student.name}
                                            </span>
                                        </div>
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600">
                                        {student.admissionNo}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600">
                                        {student.className} - {student.section}
                                    </td>

                                    <td className="px-5 py-4 text-sm text-gray-600">
                                        {student.phone}
                                    </td>

                                    <td className="px-5 py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${student.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {student.status}
                                        </span>
                                    </td>

                                    <td className="px-5 py-4">
                                        <div className="flex items-center justify-center gap-2">
                                            <button
                                                title="View"
                                                onClick={() => navigate(`/admin/students/${student.id}`)}
                                                className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                                            >
                                                <Eye size={17} />
                                            </button>

                                            <button
                                                title="Edit"
                                                className="rounded-lg p-2 text-green-600 hover:bg-green-50"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            <button
                                                title="Delete"
                                                onClick={() => handleDelete(student.id)}
                                                className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}

                            {filteredStudents.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="px-5 py-10 text-center text-sm text-gray-500">
                                        No students found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Table Footer */}
                <div className="border-t border-gray-100 px-5 py-4">
                    <p className="text-sm text-gray-500">
                        Showing {filteredStudents.length} of {students.length} students
                    </p>
                </div>
            </div>
        </div>
    );
}

export default StudentList;
