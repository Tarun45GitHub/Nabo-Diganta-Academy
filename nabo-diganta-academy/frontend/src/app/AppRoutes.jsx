
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "../features/public/home/Home";
import AdminLayout from "../layouts/AdminLayout";
import Dashboard from "../components/admin/dashboard/Dashboard";
import StudentList from "../components/admin/students/StudentList";
import StudentForm from "../components/admin/students/StudentForm";
import StudentDetails from "../components/admin/students/StudentDetails";
import PaymentList from "../components/admin/payments/PaymentList";
import PaymentForm from "../components/admin/payments/PaymentForm";
import FacultyList from "../components/admin/faculty/FacultyList";
import FacultyForm from "../components/admin/faculty/FacultyForm";
import FacultyDetails from "../components/admin/faculty/FacultyDetails";
import FacultyEdit from "../components/admin/faculty/FacultyEdit";
import NoticeList from "../components/admin/notices/NoticeList";
import NoticeForm from "../components/admin/notices/NoticeForm";
import NoticeDetails from "../components/admin/notices/NoticeDetails";
import NoticeEdit from "../components/admin/notices/NoticeEdit";


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />

          <Route path="dashboard" element={<Dashboard />} />

          <Route path="students" element={<StudentList />} />
          <Route path="students/add" element={<StudentForm />} />
          <Route path="students/:id" element={<StudentDetails />} />

          <Route path="payments" element={<PaymentList />} />
          <Route path="payments/add" element={<PaymentForm />} /> 

          <Route path="faculty" element={<FacultyList />} />
          <Route path="faculty/add" element={<FacultyForm />} />
          <Route path="faculty/:id" element={<FacultyDetails />} />
          <Route path="faculty/:id/edit" element={<FacultyEdit />} />

          <Route path="notices" element={<NoticeList />} />
          <Route path="notices/add" element={<NoticeForm />} />
          <Route path="notices/:id" element={<NoticeDetails />} />
          <Route path="notices/:id/edit" element={<NoticeEdit />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
