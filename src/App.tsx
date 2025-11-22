import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Layout from './components/Layout';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ParkingMap from './components/ParkingMap';
import Sessions from './components/Sessions';
import Payments from './components/Payments';
import Reports from './components/Reports';
import Users from './components/Users';
import Settings from './components/Settings';
import Notifications from './components/Notifications';
import AIModule from './components/AIModule';
import MobileApp from './components/MobileApp';
import Wallet from './components/Wallet';
import History from './components/History';
import OperatorEntry from './components/OperatorEntry';
import OperatorTicket from './components/OperatorTicket';

import SuperAdminCreateParking from './components/SuperAdminCreateParking';
import SuperAdminParkingsList from './components/SuperAdminParkingsList';

// Nouveau Layout + pages internes du module parking
import SuperAdminParkingLayout from './components/SuperAdminParkingLayout';
import SuperAdminParkingDetails from './components/SuperAdminParkingDetails';

type UserRole = 'admin' | 'operator' | 'customer' | 'gestionnaire' | 'superadmin';

interface UserData {
  role: UserRole;
  name?: string;
  email?: string;
}

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
  userRole?: UserRole | null;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole, userRole }) => {
  if (!userRole) return <Navigate to="/login" replace />;

  if (requiredRole) {
    const roleHierarchy: Record<UserRole, number> = {
      customer: 1,
      operator: 2,
      gestionnaire: 2,
      admin: 3,
      superadmin: 4
    };

    if (roleHierarchy[userRole] < roleHierarchy[requiredRole]) {
      switch (userRole) {
        case 'customer': return <Navigate to="/parking" replace />;
        case 'operator': return <Navigate to="/sessions" replace />;
        case 'gestionnaire': return <Navigate to="/history" replace />;
        case 'admin': return <Navigate to="/dashboard" replace />;
        case 'superadmin': return <Navigate to="/superAdminCreateParking" replace />;
        default: return <Navigate to="/parking" replace />;
      }
    }
  }

  return <>{children}</>;
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userDataString = localStorage.getItem('user');

    if (token && userDataString) {
      try {
        const user = JSON.parse(userDataString);
        setIsAuthenticated(true);
        setUserRole(user.role);
        setUserData(user);
      } catch {
        handleSignOut();
      }
    }

    setIsLoading(false);
  }, []);

  const handleLoginSuccess = (token: string, user: UserData) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('user', JSON.stringify(user));
    setIsAuthenticated(true);
    setUserRole(user.role);
    setUserData(user);
  };

  const handleSignOut = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUserRole(null);
    setUserData(null);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 border-4 border-blue-500 rounded-full border-t-transparent animate-spin"></div>
          <p className="text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate to={
                userRole === 'admin' ? '/dashboard' :
                userRole === 'superadmin' ? '/superAdminCreateParking' :
                userRole === 'operator' ? '/sessions' :
                userRole === 'gestionnaire' ? '/history' :
                '/parking'
              } replace />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} />
            )
          }
        />

        {/* LAYOUT GLOBAL */}
        <Route
          path="/"
          element={
            isAuthenticated && userRole ? (
              <Layout onSignOut={handleSignOut} userRole={userRole} userData={userData} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        >

          {/* REDIRECTION PAR DEFAUT */}
          <Route
            index
            element={
              userRole === 'admin' ? <Navigate to="/dashboard" replace /> :
              userRole === 'superadmin' ? <Navigate to="/superAdminCreateParking" replace /> :
              userRole === 'operator' ? <Navigate to="/sessions" replace /> :
              userRole === 'gestionnaire' ? <Navigate to="/history" replace /> :
              <Navigate to="/parking" replace />
            }
          />

          {/* ADMIN */}
          <Route path="dashboard" element={<ProtectedRoute requiredRole="admin" userRole={userRole}><Dashboard /></ProtectedRoute>} />
          <Route path="users" element={<ProtectedRoute requiredRole="admin" userRole={userRole}><Users /></ProtectedRoute>} />
          <Route path="settings" element={<ProtectedRoute requiredRole="admin" userRole={userRole}><Settings /></ProtectedRoute>} />
          <Route path="notifications" element={<ProtectedRoute requiredRole="admin" userRole={userRole}><Notifications /></ProtectedRoute>} />
          <Route path="ai" element={<ProtectedRoute requiredRole="admin" userRole={userRole}><AIModule /></ProtectedRoute>} />
          <Route path="mobile" element={<ProtectedRoute requiredRole="admin" userRole={userRole}><MobileApp /></ProtectedRoute>} />

          {/* SUPERADMIN */}
          <Route path="superAdminCreateParking" element={
            <ProtectedRoute requiredRole="superadmin" userRole={userRole}>
              <SuperAdminCreateParking />
            </ProtectedRoute>
          } />

          <Route path="superadmin/parkings" element={
            <ProtectedRoute requiredRole="superadmin" userRole={userRole}>
              <SuperAdminParkingsList />
            </ProtectedRoute>
          } />

          {/* ---- MODULE COMPLET PARKING ---- */}
          <Route
            path="superadmin/parking/:id"
            element={
              <ProtectedRoute requiredRole="superadmin" userRole={userRole}>
                <SuperAdminParkingLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<SuperAdminParkingDetails />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="sessions" element={<Sessions />} />
            <Route path="payments" element={<Payments />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
            <Route path="users" element={<Users />} />
            <Route path="ai" element={<AIModule />} />
          </Route>

          {/* OTHER ROLES */}
          <Route path="parking" element={<ParkingMap />} />
          <Route path="sessions" element={<ProtectedRoute requiredRole="operator" userRole={userRole}><Sessions /></ProtectedRoute>} />
          <Route path="payments" element={<ProtectedRoute requiredRole="operator" userRole={userRole}><Payments /></ProtectedRoute>} />
          <Route path="reports" element={<ProtectedRoute requiredRole="gestionnaire" userRole={userRole}><Reports /></ProtectedRoute>} />
          <Route path="history" element={<ProtectedRoute requiredRole="gestionnaire" userRole={userRole}><History /></ProtectedRoute>} />
          <Route path="operatorEntry" element={<ProtectedRoute requiredRole="operator" userRole={userRole}><OperatorEntry password="1234" /></ProtectedRoute>} />
          <Route path="operatorTicket" element={<ProtectedRoute requiredRole="operator" userRole={userRole}><OperatorTicket /></ProtectedRoute>} />
          <Route path="wallet" element={<ProtectedRoute requiredRole="customer" userRole={userRole}><Wallet /></ProtectedRoute>} />

        </Route>

        {/* CATCH ALL */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} replace />} />
      </Routes>
    </Router>
  );
}

export default App;
