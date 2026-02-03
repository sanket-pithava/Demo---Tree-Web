import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import DashboardLayout from '../components/layout/DashboardLayout';
import Login from '../pages/auth/Login';
import ForgotPassword from '../pages/auth/ForgotPassword';
import Dashboard from '../pages/dashboard/Dashboard';
import Members from '../pages/users/Members';
import AddMember from '../pages/users/AddMember';
import Roles from '../pages/roles/Roles';
import Trees from '../pages/trees/Trees';
import AddParent from '../pages/trees/AddParent';
import AddChild from '../pages/trees/AddChild';
import AddMemberTree from '../pages/trees/AddMemberTree';

const AppRoutes = () => {
    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/auth/forgot-password" element={<ForgotPassword />} />

            {/* Protected Routes */}
            <Route
                path="/"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <Dashboard />
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />

            {/* Members Routes */}
            <Route
                path="/users"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <Members />
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/users/add"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <AddMember />
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />

            {/* Trees Pages */}
            <Route
                path="/trees"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <Trees />
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/trees/add"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <AddMemberTree />
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/trees/add-parent"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <AddParent />
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />
            <Route
                path="/trees/add-child"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <AddChild />
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />

            {/* Roles Page */}
            <Route
                path="/roles"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <Roles />
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />

            <Route
                path="/settings"
                element={
                    <ProtectedRoute>
                        <DashboardLayout>
                            <div className="p-4 bg-white rounded-xl">Settings Placeholder</div>
                        </DashboardLayout>
                    </ProtectedRoute>
                }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
};

export default AppRoutes;
