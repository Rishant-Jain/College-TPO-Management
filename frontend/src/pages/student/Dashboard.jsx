import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function StudentDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
                            <p className="text-sm text-gray-600 mt-1">Welcome, {user?.email}</p>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="btn-secondary"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Profile Status Card */}
                    <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile Status</h3>
                        <p className="text-sm text-gray-600 mb-4">Complete your profile to apply for placement drives</p>
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium text-yellow-600">Pending Verification</span>
                            <button
                                onClick={() => navigate('/student/profile')}
                                className="text-sm text-primary-600 hover:text-primary-700 font-medium"
                            >
                                Complete Profile →
                            </button>
                        </div>
                    </div>

                    {/* Available Drives Card */}
                    <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Available Drives</h3>
                        <p className="text-sm text-gray-600 mb-4">Placement opportunities for you</p>
                        <div className="flex items-center justify-between">
                            <span className="text-3xl font-bold text-primary-600">0</span>
                            <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                                View All →
                            </button>
                        </div>
                    </div>

                    {/* Applications Card */}
                    <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">My Applications</h3>
                        <p className="text-sm text-gray-600 mb-4">Track your application status</p>
                        <div className="flex items-center justify-between">
                            <span className="text-3xl font-bold text-gray-600">0</span>
                            <button className="text-sm text-primary-600 hover:text-primary-700 font-medium">
                                View All →
                            </button>
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-8 card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <button
                            onClick={() => navigate('/student/profile')}
                            className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
                        >
                            <div className="text-center">
                                <div className="text-2xl mb-2">📝</div>
                                <p className="text-sm font-medium text-gray-900">Update Profile</p>
                            </div>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
                            <div className="text-center">
                                <div className="text-2xl mb-2">📄</div>
                                <p className="text-sm font-medium text-gray-900">Upload Resume</p>
                            </div>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
                            <div className="text-center">
                                <div className="text-2xl mb-2">🔍</div>
                                <p className="text-sm font-medium text-gray-900">Browse Drives</p>
                            </div>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
                            <div className="text-center">
                                <div className="text-2xl mb-2">📊</div>
                                <p className="text-sm font-medium text-gray-900">View Analytics</p>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="mt-8 card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                    <div className="text-center py-8 text-gray-500">
                        <p>No recent activity</p>
                        <p className="text-sm mt-2">Your recent actions will appear here</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
