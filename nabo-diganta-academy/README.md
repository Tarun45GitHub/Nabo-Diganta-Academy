nabo-diganta-academy/
│
├── frontend/
│
├── backend/
│
├── docs/
│   ├── architecture.md
│   ├── database-design.md
│   ├── api-documentation.md
│   └── development-guide.md
│
├── .gitignore
├── README.md
└── package.json


frontend/
│
├── public/
│   ├── images/
│   ├── logos/
│   └── documents/
│
├── src/
│   │
│   ├── app/
│   │   ├── App.jsx
│   │   ├── AppRoutes.jsx
│   │   ├── providers/
│   │   │   └── AppProviders.jsx
│   │   └── config/
│   │       └── app.config.js
│   │
│   ├── assets/
│   │   ├── images/
│   │   ├── icons/
│   │   └── fonts/
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.jsx
│   │   │   ├── Input.jsx
│   │   │   ├── Modal.jsx
│   │   │   ├── Table.jsx
│   │   │   └── Loader.jsx
│   │   │
│   │   └── shared/
│   │       ├── Navbar.jsx
│   │       ├── Footer.jsx
│   │       └── PageHeader.jsx
│   │
│   ├── layouts/
│   │   ├── PublicLayout.jsx
│   │   ├── AdminLayout.jsx
│   │   └── AuthLayout.jsx
│   │
│   ├── features/
│   │   │
│   │   ├── public/
│   │   │   ├── home/
│   │   │   │   ├── Home.jsx
│   │   │   │   └── components/
│   │   │   ├── about/
│   │   │   ├── academics/
│   │   │   ├── faculty/
│   │   │   ├── notices/
│   │   │   ├── gallery/
│   │   │   ├── admission/
│   │   │   └── contact/
│   │   │
│   │   ├── auth/
│   │   │   ├── Login.jsx
│   │   │   ├── authService.js
│   │   │   └── authSlice.js
│   │   │
│   │   ├── dashboard/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── dashboardService.js
│   │   │   └── components/
│   │   │
│   │   ├── students/
│   │   │   ├── pages/
│   │   │   │   ├── StudentList.jsx
│   │   │   │   ├── AddStudent.jsx
│   │   │   │   └── StudentDetails.jsx
│   │   │   ├── components/
│   │   │   ├── studentService.js
│   │   │   └── studentSlice.js
│   │   │
│   │   ├── faculty/
│   │   ├── classes/
│   │   ├── subjects/
│   │   ├── notices/
│   │   ├── admissions/
│   │   ├── attendance/
│   │   ├── events/
│   │   ├── gallery/
│   │   └── settings/
│   │
│   ├── services/
│   │   ├── apiClient.js
│   │   └── endpoints.js
│   │
│   ├── hooks/
│   ├── utils/
│   ├── constants/
│   ├── styles/
│   │
│   ├── main.jsx
│   └── index.css
│
├── .env
└── package.json

backend/
│
├── src/
│   │
│   ├── config/
│   │   ├── database.js
│   │   ├── environment.js
│   │   └── cors.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Student.js
│   │   ├── Faculty.js
│   │   ├── Class.js
│   │   ├── Section.js
│   │   ├── Subject.js
│   │   ├── Notice.js
│   │   ├── Admission.js
│   │   ├── Attendance.js
│   │   ├── Event.js
│   │   ├── Gallery.js
│   │   └── SchoolSetting.js
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── student.controller.js
│   │   ├── faculty.controller.js
│   │   ├── class.controller.js
│   │   ├── section.controller.js
│   │   ├── subject.controller.js
│   │   ├── notice.controller.js
│   │   ├── admission.controller.js
│   │   ├── attendance.controller.js
│   │   ├── event.controller.js
│   │   ├── gallery.controller.js
│   │   └── setting.controller.js
│   │
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── student.service.js
│   │   ├── faculty.service.js
│   │   ├── class.service.js
│   │   ├── section.service.js
│   │   ├── subject.service.js
│   │   ├── notice.service.js
│   │   ├── admission.service.js
│   │   ├── attendance.service.js
│   │   ├── event.service.js
│   │   ├── gallery.service.js
│   │   └── setting.service.js
│   │
│   ├── routes/
│   │   ├── index.js
│   │   ├── auth.routes.js
│   │   ├── student.routes.js
│   │   ├── faculty.routes.js
│   │   ├── class.routes.js
│   │   ├── section.routes.js
│   │   ├── subject.routes.js
│   │   ├── notice.routes.js
│   │   ├── admission.routes.js
│   │   ├── attendance.routes.js
│   │   ├── event.routes.js
│   │   ├── gallery.routes.js
│   │   └── setting.routes.js
│   │
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── error.middleware.js
│   │   ├── validate.middleware.js
│   │   ├── notFound.middleware.js
│   │   └── upload.middleware.js
│   │
│   ├── validators/
│   │   ├── auth.validator.js
│   │   ├── student.validator.js
│   │   ├── faculty.validator.js
│   │   ├── notice.validator.js
│   │   └── admission.validator.js
│   │
│   ├── utils/
│   │   ├── asyncHandler.js
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   ├── generateToken.js
│   │   └── pagination.js
│   │
│   ├── constants/
│   │   ├── roles.js
│   │   └── messages.js
│   │
│   ├── app.js
│   └── server.js
│
├── tests/
│   ├── unit/
│   └── integration/
│
├── .env
├── .env.example
├── .gitignore
└── package.json