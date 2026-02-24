
import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from './components/Layout';
import ErrorBoundary from './components/common/ErrorBoundary';
import { useDota } from './context/DotaContext';
import { useAuth } from './context/AuthContext';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Library = lazy(() => import('./pages/Library'));
const HeroDetail = lazy(() => import('./pages/HeroDetail'));
const ItemDetail = lazy(() => import('./pages/ItemDetail'));
const Profile = lazy(() => import('./pages/Profile'));
const Admin = lazy(() => import('./pages/Admin'));
const Login = lazy(() => import('./pages/Login'));
const Compare = lazy(() => import('./pages/Compare'));
const Settings = lazy(() => import('./pages/Settings'));

const GlobalLoader = ({ message }) => (
  <div className="min-h-screen bg-dota-dark flex flex-col items-center justify-center">
    <div className="w-16 h-16 border-4 border-dota-red border-t-transparent rounded-full animate-spin mb-4" />
    <p className="text-white font-dota tracking-widest animate-pulse uppercase text-sm">
      {message || "Consulting the Oracle..."}
    </p>
  </div>
);

const SplashScreen = () => (
  <div className="fixed inset-0 bg-dota-dark flex flex-col items-center justify-center z-50">
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="relative"
    >
      <div className="w-24 h-24 border-b-2 border-dota-red rounded-full animate-spin" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-16 h-16 border-t-2 border-dota-red rounded-full animate-spin-slow" />
      </div>
    </motion.div>
    <h2 className="mt-8 text-white font-dota tracking-[0.3em] uppercase animate-pulse">Synchronizing Public Archives</h2>
    <p className="mt-2 text-gray-500 text-[10px] uppercase tracking-widest">Global Data Access Enabled</p>
  </div>
);

function App() {
  const { loading: syncLoading } = useDota();
  const { user } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
    // Force redirect to home page on initial mount
    navigate('/', { replace: true });
  }, []);

  if (syncLoading) {
    return <SplashScreen />;
  }

  return (
    <Layout>
      <ErrorBoundary fallbackMessage="The Archives are temporarily inaccessible. Please return to the fountain.">
        <Suspense fallback={<GlobalLoader message="Deciphering Scroll..." />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/heroes" element={<Library />} />
            <Route path="/items" element={<Library />} />
            <Route path="/library" element={<Library />} />
            <Route path="/hero/:heroId" element={<HeroDetail />} />
            <Route path="/item/:itemId" element={<ItemDetail />} />
            <Route path="/player/:steamId" element={user ? <Profile /> : <Navigate to="/login" replace />} />
            <Route path="/stats/:steamId" element={user ? <Profile /> : <Navigate to="/login" replace />} />

            {/* Direct Admin Access via Secret Route */}
            <Route path="/admin" element={<Admin />} />
            <Route path="/login" element={<Login />} />
            <Route path="/compare" element={user ? <Compare /> : <Navigate to="/login" replace />} />
            <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" replace />} />

            {/* Catch-all Wildcard -> Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Layout>
  );
}

export default App;
