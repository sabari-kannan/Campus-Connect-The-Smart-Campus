import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'sonner';
import Header from '@/components/common/Header';
import routes from './routes';

function AppContent() {
  const location = useLocation();
  
  // Public routes that should not show the header
  const publicRoutes = ['/login', '/register', '/college-setup', '/admin/login', '/demo-setup'];
  const showHeader = !publicRoutes.includes(location.pathname);

  return (
    <div className="flex flex-col min-h-screen">
      {showHeader && <Header />}
      <main className="flex-grow">
        <Routes>
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <Router>
        <AuthProvider>
          <AppContent />
          <Toaster position="top-right" richColors />
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
