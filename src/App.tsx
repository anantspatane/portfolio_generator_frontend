// src/App.tsx (Updated with Footer)
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import Auth from './components/Auth';
import Navbar from './components/Navbar';
import TemplateSelection from './components/TemplateSelection';
import PortfolioForm from './components/PortfolioForm';
import ProfessionalsList from './components/ProfessionalsList';
import PortfolioPage from './components/PortfolioPage';
import LoadingSpinner from './components/LoadingSpinner';
import MyProfile from './components/MyProfile';
import PortfolioEditor from './components/PortfolioEditor';
import type { User } from './types';
import './App.css';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email || '',
          displayName: firebaseUser.displayName || '',
          photoURL: firebaseUser.photoURL || null
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {user ? (
          <>
            <Navbar user={user} />
            <main className="pt-16 flex-1">
              <Routes>
                <Route path="/" element={<ProfessionalsList />} />
                <Route path="/templates" element={<TemplateSelection />} />
                <Route path="/form/:templateId" element={<PortfolioForm />} />
                <Route path="/portfolio/:id" element={<PortfolioPage />} />
                <Route path="/profile" element={<MyProfile />} />
                <Route path="/edit/:id" element={<PortfolioEditor />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            {/* Footer */}
            <footer className="mt-4 pt-1 border-t border-gray-200 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center space-y-2 pb-8">
                  <p className="text-sm text-gray-600">
                    Showcase Project by <span className="font-semibold text-gray-800">Anant Patane</span>
                  </p>
                  <p className="text-xs text-gray-500">
                    <a 
                      href="mailto:anantpatane.github@gmail.com" 
                      className="hover:text-gray-700 transition-colors underline decoration-dotted"
                    >
                      anantpatane.github@gmail.com
                    </a>
                  </p>
                  <p className="text-xs text-gray-400">
                    Note: This application uses placeholder data and sample images for demonstration purposes
                  </p>
                </div>
              </div>
            </footer>
          </>
        ) : (
          <Routes>
            <Route path="/login" element={<Auth />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        )}
      </div>
    </Router>
  );
};

export default App;