import React, { useState, useEffect } from 'react';
import { AuthProvider, hasSavedSession } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ProtectedRoute } from './components/ProtectedRoute';
import { SplashScreen } from './components/SplashScreen';
import { ErrorBoundary } from './components/ErrorBoundary';
import { safeGetSession, safeSetSession } from './utils/storage';
import { useDocumentMeta } from './utils/seo';

import { LandingPage } from './pages/LandingPage';
import { KalikiriAutoBookingPage } from './pages/KalikiriAutoBookingPage';
import { OutstationTripsPage } from './pages/OutstationTripsPage';
import { DriverInfoPage } from './pages/DriverInfoPage';
import { LoginPage } from './pages/LoginPage';
import { OwnerLoginPage } from './pages/OwnerLoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { CustomerDashboard } from './pages/CustomerDashboard';
import { BookingFormPage } from './pages/BookingFormPage';
import { BookingStatusPage } from './pages/BookingStatusPage';
import { MyRidesPage } from './pages/MyRidesPage';
import { DriverDashboard } from './pages/DriverDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { ProfilePage } from './pages/ProfilePage';
import { VerifyEmailPage } from './pages/VerifyEmailPage';
import { TermsAcceptancePage } from './pages/TermsAcceptancePage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ForgotPasswordPage } from './pages/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/ResetPasswordPage';
import { SupportPage } from './pages/SupportPage';

function normalizePath(path: string): string {
  const stripped = path.split('?')[0] || '/';
  if (stripped.length > 1) {
    return stripped.replace(/\/+$/, '') || '/';
  }
  return stripped;
}

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(
    () => normalizePath(window.location.pathname || '/')
  );

  const [showSplash, setShowSplash] = useState<boolean>(() => {
    if (safeGetSession('kk_splash_seen')) return false;
    const initialPath = normalizePath(window.location.pathname || '/');
    // Skip full-screen splash for fresh unauthenticated visitors landing on the public homepage
    if (initialPath === '/' && !hasSavedSession()) return false;
    return true;
  });

  useDocumentMeta(currentPath);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname || '/'));
    };

    window.addEventListener('popstate', onPopState);

    return () => {
      window.removeEventListener('popstate', onPopState);
    };
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(normalizePath(path));
    window.dispatchEvent(new Event('popstate'));
    window.scrollTo(0, 0);
  };

  const isOwnerRoute =
    currentPath === '/owner/login' ||
    currentPath === '/owner/dashboard';

  const isBookingRoute =
    currentPath === '/book' ||
    currentPath === '/book/' ||
    currentPath === '/book-auto' ||
    currentPath === '/fare-estimate';

  const renderContent = () => {

    // =========================
    // PUBLIC ROUTES
    // =========================

    if (currentPath === '/' || currentPath === '') {
      return <LandingPage navigate={navigate} />;
    }

    if (currentPath === '/kalikiri-auto-booking') {
      return <KalikiriAutoBookingPage navigate={navigate} />;
    }

    if (currentPath === '/outstation-trips') {
      return <OutstationTripsPage navigate={navigate} />;
    }

    if (currentPath === '/drivers') {
      return <DriverInfoPage navigate={navigate} />;
    }

    if (currentPath === '/login') {
      return <LoginPage navigate={navigate} />;
    }

    if (currentPath === '/forgot-password') {
      return <ForgotPasswordPage navigate={navigate} />;
    }

    if (currentPath === '/reset-password') {
      return <ResetPasswordPage navigate={navigate} />;
    }

    if (currentPath === '/register') {
      return <RegisterPage navigate={navigate} />;
    }
    if (currentPath === '/verify-email') {
      return <VerifyEmailPage navigate={navigate} />;
    }

    if (currentPath === '/terms') {
      return <TermsPage navigate={navigate} />;
    }

    if (currentPath === '/privacy') {
      return <PrivacyPage navigate={navigate} />;
    }

    if (currentPath === '/support' || currentPath === '/help') {
      return <SupportPage navigate={navigate} />;
    }

    if (currentPath === '/accept-terms') {
      return (
        <ProtectedRoute
          allowedRoles={['customer', 'driver', 'admin']}
          navigate={navigate}
          skipTermsCheck={true}
        >
          <TermsAcceptancePage navigate={navigate} />
        </ProtectedRoute>
      );
    }

    // =========================
    // OWNER LOGIN
    // =========================

    if (currentPath === '/owner/login') {
      return <OwnerLoginPage navigate={navigate} />;
    }

    // =========================
    // OWNER DASHBOARD
    // =========================

    if (currentPath === '/owner/dashboard') {
      return (
        <ProtectedRoute
          allowedRoles={['admin']}
          navigate={navigate}
        >
          <AdminDashboard navigate={navigate} />
        </ProtectedRoute>
      );
    }

    // =========================
    // CUSTOMER DASHBOARD
    // =========================

    if (currentPath === '/dashboard') {
      return (
        <ProtectedRoute
          allowedRoles={['customer']}
          navigate={navigate}
        >
          <CustomerDashboard navigate={navigate} />
        </ProtectedRoute>
      );
    }

    // =========================
    // CUSTOMER BOOKING
    // =========================

    if (
      currentPath === '/book' ||
      currentPath === '/book-auto' ||
      currentPath === '/fare-estimate'
    ) {
      return (
        <ProtectedRoute
          allowedRoles={['customer']}
          navigate={navigate}
        >
          <BookingFormPage navigate={navigate} />
        </ProtectedRoute>
      );
    }

    // =========================
    // CUSTOMER RIDES
    // =========================

    if (
      currentPath === '/my-daily-rides' ||
      currentPath === '/my-rides'
    ) {
      return (
        <ProtectedRoute
          allowedRoles={['customer']}
          navigate={navigate}
        >
          <MyRidesPage navigate={navigate} initialTab="daily" />
        </ProtectedRoute>
      );
    }

    if (currentPath === '/my-outstation-trips') {
      return (
        <ProtectedRoute
          allowedRoles={['customer']}
          navigate={navigate}
        >
          <MyRidesPage navigate={navigate} initialTab="outstation" />
        </ProtectedRoute>
      );
    }

    if (currentPath === '/all-rides') {
      return (
        <ProtectedRoute
          allowedRoles={['customer']}
          navigate={navigate}
        >
          <MyRidesPage navigate={navigate} initialTab="all" />
        </ProtectedRoute>
      );
    }

    // =========================
    // PROFILE
    // =========================

    if (currentPath === '/profile') {
      return (
        <ProtectedRoute
          allowedRoles={['customer', 'driver', 'admin']}
          navigate={navigate}
        >
          <ProfilePage navigate={navigate} />
        </ProtectedRoute>
      );
    }

    // =========================
    // BOOKING STATUS
    // =========================

    if (currentPath.startsWith('/booking/')) {
      const id = currentPath.replace('/booking/', '');

      return (
        <ProtectedRoute
          allowedRoles={['customer']}
          navigate={navigate}
        >
          <BookingStatusPage
            bookingId={id}
            navigate={navigate}
          />
        </ProtectedRoute>
      );
    }

    // =========================
    // DRIVER DASHBOARD
    // =========================

    if (currentPath === '/driver') {
      return (
        <ProtectedRoute
          allowedRoles={['driver']}
          navigate={navigate}
        >
          <DriverDashboard navigate={navigate} />
        </ProtectedRoute>
      );
    }

    // =========================
    // 404
    // =========================

    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center bg-[#0B0B0D] text-white">
        <div className="w-14 h-14 rounded-2xl bg-[#171719] border border-[#303034] text-[#C6FF3D] flex items-center justify-center text-3xl mb-4 shadow-subtle">
          🛺
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          Page Not Found
        </h2>

        <p className="text-sm text-[#A1A1AA] mb-6 max-w-sm">
          The page you requested does not exist or has been moved.
        </p>

        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navigate('/');
          }}
          className="px-6 py-2.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-xs rounded-xl shadow-glow-lime transition-all"
        >
          Go to Home
        </a>
      </div>
    );
  };

  return (
    <ErrorBoundary>
      <AuthProvider>
        <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-white font-sans antialiased">

          {/* Splash screen on fresh browser open */}
          {showSplash && (
            <SplashScreen
              onComplete={() => {
                safeSetSession('kk_splash_seen', 'true');
                setShowSplash(false);
              }}
            />
          )}

          {/* Top Navbar */}
          {!isOwnerRoute && (
            <Navbar
              currentPath={currentPath}
              navigate={navigate}
            />
          )}

          <main className="flex-1">
            <ErrorBoundary>
              {renderContent()}
            </ErrorBoundary>
          </main>

          {/* Footer (hidden on Owner console and Book Auto screens) */}
          {!isOwnerRoute && !isBookingRoute && (
            <Footer navigate={navigate} currentPath={currentPath} />
          )}
        </div>
      </AuthProvider>
    </ErrorBoundary>
  );
};
