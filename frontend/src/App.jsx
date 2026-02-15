import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// Pages
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import StudentDashboard from './pages/student/Dashboard';
import StudentProfile from './pages/student/StudentProfile';
import CompanyDashboard from './pages/company/Dashboard';
import CompanyProfile from './pages/company/CompanyProfile';
import AdminDashboard from './pages/admin/Dashboard';

// Protected Route Component
const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/" replace />;
    }

    return children;
};

function App() {
    const { user } = useAuth();

    // Redirect to appropriate dashboard based on role
    const getDashboardRoute = () => {
        if (!user) return '/login';

        switch (user.role) {
            case 'STUDENT':
                return '/student/dashboard';
            case 'COMPANY':
                return '/company/dashboard';
            case 'TPO_ADMIN':
            case 'COORDINATOR':
                return '/admin/dashboard';
            default:
                return '/login';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            <Routes>
                {/* Public Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Routes - Student */}
                <Route
                    path="/student/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={['STUDENT']}>
                            <StudentDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/student/profile"
                    element={
                        <ProtectedRoute allowedRoles={['STUDENT']}>
                            <StudentProfile />
                        </ProtectedRoute>
                    }
                />

                {/* Protected Routes - Company */}
                <Route
                    path="/company/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={['COMPANY']}>
                            <CompanyDashboard />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/company/profile"
                    element={
                        <ProtectedRoute allowedRoles={['COMPANY']}>
                            <CompanyProfile />
                        </ProtectedRoute>
                    }
                />

                {/* Protected Routes - Admin/Coordinator */}
                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute allowedRoles={['TPO_ADMIN', 'COORDINATOR']}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Default Route */}
                <Route path="/" element={<Navigate to={getDashboardRoute()} replace />} />

                {/* 404 Route */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    );
}

export default App;
