import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const roleDisplay = user?.role === 'TPO_ADMIN' ? 'TPO Administrator' : 'Placement Coordinator';

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-bold text-gray-900">{roleDisplay} Dashboard</h1>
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Total Students Card */}
                    <div className="card">
                        <h3 className="text-sm font-medium text-gray-600 mb-1">Total Students</h3>
                        <p className="text-3xl font-bold text-gray-900">0</p>
                        <p className="text-sm text-green-600 mt-2">↑ 0 pending verification</p>
                    </div>

                    {/* Total Companies Card */}
                    <div className="card">
                        <h3 className="text-sm font-medium text-gray-600 mb-1">Total Companies</h3>
                        <p className="text-3xl font-bold text-gray-900">0</p>
                        <p className="text-sm text-green-600 mt-2">↑ 0 pending verification</p>
                    </div>

                    {/* Active Drives Card */}
                    <div className="card">
                        <h3 className="text-sm font-medium text-gray-600 mb-1">Active Drives</h3>
                        <p className="text-3xl font-bold text-primary-600">0</p>
                        <p className="text-sm text-gray-600 mt-2">Ongoing placement drives</p>
                    </div>

                    {/* Total Applications Card */}
                    <div className="card">
                        <h3 className="text-sm font-medium text-gray-600 mb-1">Total Applications</h3>
                        <p className="text-3xl font-bold text-gray-900">0</p>
                        <p className="text-sm text-gray-600 mt-2">Across all drives</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="mt-8 card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
                            <div className="text-center">
                                <div className="text-2xl mb-2">✅</div>
                                <p className="text-sm font-medium text-gray-900">Verify Students</p>
                            </div>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
                            <div className="text-center">
                                <div className="text-2xl mb-2">🏢</div>
                                <p className="text-sm font-medium text-gray-900">Verify Companies</p>
                            </div>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
                            <div className="text-center">
                                <div className="text-2xl mb-2">📋</div>
                                <p className="text-sm font-medium text-gray-900">Manage Drives</p>
                            </div>
                        </button>
                        <button className="p-4 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all">
                            <div className="text-center">
                                <div className="text-2xl mb-2">📊</div>
                                <p className="text-sm font-medium text-gray-900">View Reports</p>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Pending Verifications */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Student Verifications</h3>
                        <div className="text-center py-8 text-gray-500">
                            <p>No pending verifications</p>
                            <p className="text-sm mt-2">All student profiles are verified</p>
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Pending Company Verifications</h3>
                        <div className="text-center py-8 text-gray-500">
                            <p>No pending verifications</p>
                            <p className="text-sm mt-2">All company profiles are verified</p>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="mt-8 card">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent System Activity</h3>
                    <div className="text-center py-8 text-gray-500">
                        <p>No recent activity</p>
                        <p className="text-sm mt-2">System activity will appear here</p>
                    </div>
                </div>
            </main>
        </div>
    );
}
