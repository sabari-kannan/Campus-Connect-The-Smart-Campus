import type { ReactNode } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import CollegeSetup from './pages/CollegeSetup';
import Dashboard from './pages/Dashboard';
import AITools from './pages/AITools';
import ComingSoon from './pages/ComingSoon';
import DemoSetup from './pages/DemoSetup';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminResources from './pages/admin/AdminResources';
import DatabaseViewer from './pages/admin/DatabaseViewer';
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
        <ComingSoon title="Resource Library" description="Browse and download course materials and past papers" />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Timetable',
    path: '/timetable',
    element: (
      <ProtectedRoute>
        <ComingSoon title="Timetable" description="View your weekly class schedule" />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Announcements',
    path: '/announcements',
    element: (
      <ProtectedRoute>
        <ComingSoon title="Announcements" description="View all campus announcements" />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Lab Guidance',
    path: '/lab-guidance',
    element: (
      <ProtectedRoute>
        <ComingSoon title="Lab Guidance" description="Access lab work guidance documents" />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Submissions',
    path: '/submissions',
    element: (
      <ProtectedRoute>
        <ComingSoon title="My Submissions" description="View and manage your submissions" />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Profile',
    path: '/profile',
    element: (
      <ProtectedRoute>
        <ComingSoon title="Profile & Settings" description="Manage your profile and preferences" />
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
        <ComingSoon title="Manage Announcements" description="Create and manage campus announcements" />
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
        <ComingSoon title="Manage Timetable" description="Edit class schedules and timings" />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Courses',
    path: '/admin/courses',
    element: (
      <ProtectedRoute requireAdmin>
        <ComingSoon title="Manage Courses" description="Add and manage course offerings" />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Lab Guidance',
    path: '/admin/lab-guidance',
    element: (
      <ProtectedRoute requireAdmin>
        <ComingSoon title="Manage Lab Guidance" description="Upload lab work guidance documents" />
      </ProtectedRoute>
    ),
    visible: false,
  },
  {
    name: 'Admin Submissions',
    path: '/admin/submissions',
    element: (
      <ProtectedRoute requireAdmin>
        <ComingSoon title="Student Records" description="View and manage student submissions" />
      </ProtectedRoute>
    ),
    visible: false,
  },
];

export default routes;
