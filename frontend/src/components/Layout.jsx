import React from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, CheckSquare } from 'lucide-react';

const Layout = ({ children }) => {
    const { user, logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-950 text-gray-100">
            <nav className="bg-gray-900 border-b border-gray-800 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
                <div className="flex items-center space-x-2">
                    <CheckSquare className="text-blue-500 h-8 w-8" />
                    <span className="text-xl font-bold tracking-tight">TaskFlow</span>
                </div>
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2 text-gray-400">
                        <User className="h-5 w-5" />
                        <span className="text-sm font-medium">{user?.username}</span>
                    </div>
                    <button
                        onClick={logout}
                        className="flex items-center space-x-2 text-gray-400 hover:text-red-400 transition-colors text-sm font-medium"
                    >
                        <LogOut className="h-5 w-5" />
                        <span>Logout</span>
                    </button>
                </div>
            </nav>
            <main className="p-8 max-w-7xl mx-auto">{children}</main>
        </div>
    );
};

export default Layout;
