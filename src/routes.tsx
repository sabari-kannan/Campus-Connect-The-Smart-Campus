import type { ReactNode } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import CollegeSetup from './pages/CollegeSetup';
import Dashboard from './pages/Dashboard';
import AITools from './pages/AITools';
import Settings from './pages/Settings';
import ComingSoon from './pages/ComingSoon';
import DemoSetup from './pages/DemoSetup';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminResources from './pages/admin/AdminResources';
import AdminAnnouncements from './pages/admin/AdminAnnouncements';
import AdminTimetable from './pages/admin/AdminTimetable';
import AdminLabGuidance from './pages/admin/AdminLabGuidance';
import AdminCourses from './pages/admin/AdminCourses';
import AdminSubmissions from './pages/admin/AdminSubmissions';
import DatabaseViewer from './pages/admin/DatabaseViewer';
import StudentSubmissions from './pages/StudentSubmissions';
import StudentResources from './pages/StudentResources';
import StudentTimetable from './pages/StudentTimetable';
import StudentAnnouncements from './pages/StudentAnnouncements';
import StudentLabGuidance from './pages/StudentLabGuidance';
import ProtectedRoute from './components/ProtectedRoute';

interface RouteConfig {
  name: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: 'Demo Setup',
    path: '/demo-setup',
    element: <DemoSetup />,
    visible: false,
  },
  {
    name: 'Login',
    path: '/login',
    element: <Login />,
    visible: false,
  },
  {
    name: 'Register',
    path: '/register',
    element: <Register />,
    visible: false,
  },
  {
    name: 'College Setup',
    path: '/college-setup',
    element: <CollegeSetup />,
    visible: false,
  },
  {
    name: 'Dashboard',
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'AI Tools',
    path: '/ai-tools',
    element: (
      <ProtectedRoute>
        <AITools />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Resources',
    path: '/resources',
    element: (
      <ProtectedRoute>
        <StudentResources />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Timetable',
    path: '/timetable',
    element: (
      <ProtectedRoute>
        <StudentTimetable />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Announcements',
    path: '/announcements',
    element: (
      <ProtectedRoute>
        <StudentAnnouncements />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Lab Guidance',
    path: '/lab-guidance',
    element: (
      <ProtectedRoute>
        <StudentLabGuidance />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Submissions',
    path: '/submissions',
    element: (
      <ProtectedRoute>
        <StudentSubmissions />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Settings',
    path: '/settings',
    element: (
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Profile',
    path: '/profile',
    element: (
      <ProtectedRoute>
        <Settings />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Login',
    path: '/admin/login',
    element: <AdminLogin />,
    visible: false,
  },
  {
    name: 'Admin Dashboard',
    path: '/admin/dashboard',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminDashboard />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Database Viewer',
    path: '/admin/database',
    element: (
      <ProtectedRoute requireAdmin>
        <DatabaseViewer />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Announcements',
    path: '/admin/announcements',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminAnnouncements />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Resources',
    path: '/admin/resources',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminResources />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Timetable',
    path: '/admin/timetable',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminTimetable />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Courses',
    path: '/admin/courses',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminCourses />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Lab Guidance',
    path: '/admin/lab-guidance',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminLabGuidance />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Submissions',
    path: '/admin/submissions',
    element: (
      <ProtectedRoute requireAdmin>
        <AdminSubmissions />
      </ProtectedRoute>
    ),
    visible: false,
  },
];

export default routes;
