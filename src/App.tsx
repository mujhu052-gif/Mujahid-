import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './lib/AuthContext';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { AITools } from './pages/AITools';
import { Pricing } from './pages/Pricing';
import { Blog } from './pages/Blog';
import { Contact } from './pages/Contact';
import { ServiceDetail } from './pages/ServiceDetail';
import ScrollToTop from './components/ScrollToTop';

// Placeholder components to ensure app builds while we implement others
const Placeholder = ({ title }: { title: string }) => (
  <div className="py-32 text-center bg-[#0a0a0a] min-h-[60vh] flex flex-col justify-center">
    <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-4">{title}</h1>
    <p className="text-gray-500 font-medium">This section is being finalized by the development team.</p>
  </div>
);

const ProtectedRoute = ({ children, adminOnly = false }: { children: React.ReactNode, adminOnly?: boolean }) => {
  const { user, profile, loading, isAdmin } = useAuth();
  
  if (loading) return null;
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !isAdmin) return <Navigate to="/dashboard" />;
  
  return <>{children}</>;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <AuthProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/:serviceId" element={<ServiceDetail />} />
            <Route path="/ai-tools" element={<AITools />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            
            {/* Client Panel */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Placeholder title="Client Dashboard" />
              </ProtectedRoute>
            } />
            
            {/* Admin Panel */}
            <Route path="/admin" element={
              <ProtectedRoute adminOnly>
                <Placeholder title="Admin Control Panel" />
              </ProtectedRoute>
            } />
          </Routes>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}
