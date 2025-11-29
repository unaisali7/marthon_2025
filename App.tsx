import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import EventDetails from './components/EventDetails';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import RegistrationForm from './components/RegistrationForm';
import AdminPanel from './components/AdminPanel';
import { saveRegistration } from './services/storage';

type ViewState = 'home' | 'register' | 'admin';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [initialSuccess, setInitialSuccess] = useState(false);

  // Check for pending registration returning from payment
  useEffect(() => {
    const pending = localStorage.getItem('pending_registration');
    if (pending) {
        try {
            const data = JSON.parse(pending);
            // Create a full registration object
            const newRegistration = {
                ...data,
                id: 'RZP_' + Date.now().toString(36).toUpperCase(),
                registrationDate: new Date().toISOString()
            };
            
            // Save to database
            saveRegistration(newRegistration);
            
            // Clear pending flag
            localStorage.removeItem('pending_registration');
            
            // Show success screen
            setInitialSuccess(true);
            setCurrentView('register');
            window.location.hash = 'register';
        } catch (e) {
            console.error("Failed to process pending registration", e);
            localStorage.removeItem('pending_registration');
        }
    }
  }, []);

  // Simple hash routing simulation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#register') setCurrentView('register');
      else if (hash === '#admin') setCurrentView('admin');
      else setCurrentView('home');
    };

    window.addEventListener('hashchange', handleHashChange);
    // Don't overwrite view if we just set it via pending registration check
    if (!localStorage.getItem('pending_registration') && !initialSuccess) {
         handleHashChange(); 
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [initialSuccess]);

  const navigate = (page: string) => {
      if (page === 'home') {
          window.location.hash = '';
          setCurrentView('home');
          setInitialSuccess(false); // Reset success state when going home
          window.scrollTo(0,0);
      } else if (page === 'register') {
          window.location.hash = 'register';
          setCurrentView('register');
          setInitialSuccess(false); // Reset success state for new registration
          window.scrollTo(0,0);
      } else if (page === 'admin') {
          window.location.hash = 'admin';
          setCurrentView('admin');
          window.scrollTo(0,0);
      } else {
        // It's a section ID
        if(currentView !== 'home') {
             window.location.hash = '';
             setCurrentView('home');
             setInitialSuccess(false);
             // Allow state update then scroll
             setTimeout(() => {
                 document.getElementById(page)?.scrollIntoView({ behavior: 'smooth' });
             }, 100);
        } else {
             document.getElementById(page)?.scrollIntoView({ behavior: 'smooth' });
        }
      }
  };

  if (currentView === 'register') {
    return <RegistrationForm onBack={() => navigate('home')} initialSuccess={initialSuccess} />;
  }

  if (currentView === 'admin') {
    return <AdminPanel onBack={() => navigate('home')} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Navbar onNavigate={navigate} />
      <main>
        <Hero onRegisterClick={() => navigate('register')} />
        <EventDetails />
        <About />
        <FAQ />
      </main>
      <Contact onAdminClick={() => navigate('admin')} />
      
      {/* Sticky Mobile Register Button */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-40 border-t border-gray-100">
        <button 
          onClick={() => navigate('register')}
          className="w-full py-3 rounded-full font-bold text-white shadow-lg"
          style={{ backgroundColor: '#FF6F00' }}
        >
          Register Now
        </button>
      </div>
    </div>
  );
}

export default App;