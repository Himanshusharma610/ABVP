import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Layout
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

// Pages
import HomePage from "./pages/HomePage";
import SubmitComplaint from "./pages/SubmitComplaint";
import TrackPage from "./pages/TrackPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminDashboardPage from "./pages/AdminDashboardPage";

// Route Guards
function ProtectedRoute({ children }) {
  const { admin, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }
  
  if (!admin) return <Navigate to="/admin/login" replace />;
  return children;
}

function PublicAdminRoute({ children }) {
  const { admin, loading } = useAuth();
  
  if (loading) return null;
  if (admin) return <Navigate to="/admin/dashboard" replace />;
  return children;
}

function AppRoutes() {
  return (
    <div className="min-h-screen w-screen flex flex-col bg-gray-50 text-gray-900 overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow w-full">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/submit" element={<SubmitComplaint />} />
          <Route path="/track" element={<TrackPage />} />
          
          {/* Admin Routes */}
          <Route 
            path="/admin/login" 
            element={
              <PublicAdminRoute>
                <AdminLoginPage />
              </PublicAdminRoute>
            } 
          />
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute>
                <AdminDashboardPage />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster 
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#ffffff',
              color: '#111827',
              border: '1px solid #e5e7eb',
            },
          }}
        />
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
}
