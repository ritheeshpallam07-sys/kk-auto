import React from 'react';
import { Logo } from './Logo';
import { Mail, ShieldCheck } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
  currentPath?: string;
}

export const Footer: React.FC<FooterProps> = ({ navigate, currentPath }) => {
  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(path);
  };

  // Determine if on a dashboard, ride, or profile page where repeated marketing sections should be omitted
  const isDashboardPage =
    currentPath === '/my-rides' ||
    currentPath === '/my-daily-rides' ||
    currentPath === '/my-outstation-trips' ||
    currentPath === '/all-rides' ||
    currentPath === '/profile' ||
    currentPath === '/driver' ||
    currentPath === '/dashboard' ||
    currentPath === '/' ||
    Boolean(currentPath?.startsWith('/booking/'));

  return (
    <footer className="bg-[#090909] text-[#B8B8B8] border-t border-[#2A2A2A] safe-bottom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">

        {/* Marketing columns (Quick Links, Services, Support) - Omitted from dashboard & profile pages */}
        {!isDashboardPage && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8">

            {/* Brand */}
            <div className="space-y-3.5">
              <Logo size="md" showTagline={false} />

              <p className="text-xs text-[#B8B8B8] leading-relaxed max-w-xs">
                Fast, dependable, and transparent auto-rickshaw rides with point-to-point fixed fares. Your ride is always just a tap away.
              </p>

              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <ShieldCheck className="w-4 h-4 text-[#B7F52A]" />
                <span>Verified Drivers & Safe Rides</span>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-xs font-bold text-white mb-3.5 uppercase tracking-wider">
                Quick Links
              </h4>

              <ul className="space-y-2 text-xs">
                <li>
                  <a href="/" onClick={go('/')} className="hover:text-[#B7F52A] transition-colors">
                    Home
                  </a>
                </li>

                <li>
                  <a
                    href="/kalikiri-auto-booking"
                    onClick={go('/kalikiri-auto-booking')}
                    className="hover:text-[#B7F52A] transition-colors"
                  >
                    Kalikiri Auto Booking
                  </a>
                </li>

                <li>
                  <a
                    href="/outstation-trips"
                    onClick={go('/outstation-trips')}
                    className="hover:text-[#B7F52A] transition-colors"
                  >
                    Outstation Trip Requests
                  </a>
                </li>

                <li>
                  <a
                    href="/drivers"
                    onClick={go('/drivers')}
                    className="hover:text-[#B7F52A] transition-colors"
                  >
                    Driver Registration
                  </a>
                </li>

                <li>
                  <a href="/book" onClick={go('/book')} className="hover:text-[#B7F52A] transition-colors">
                    Book an Auto
                  </a>
                </li>

                <li>
                  <a
                    href="/my-daily-rides"
                    onClick={go('/my-daily-rides')}
                    className="hover:text-[#B7F52A] transition-colors"
                  >
                    My Daily Rides
                  </a>
                </li>

                <li>
                  <a
                    href="/my-outstation-trips"
                    onClick={go('/my-outstation-trips')}
                    className="hover:text-[#B7F52A] transition-colors"
                  >
                    My Outstation Trips
                  </a>
                </li>

                <li>
                  <a href="/all-rides" onClick={go('/all-rides')} className="hover:text-[#B7F52A] transition-colors">
                    All Rides
                  </a>
                </li>

                <li>
                  <a href="/profile" onClick={go('/profile')} className="hover:text-[#B7F52A] transition-colors">
                    Profile & Settings
                  </a>
                </li>

                <li>
                  <a href="/terms" onClick={go('/terms')} className="hover:text-[#B7F52A] transition-colors">
                    Terms & Conditions
                  </a>
                </li>

                <li>
                  <a href="/privacy" onClick={go('/privacy')} className="hover:text-[#B7F52A] transition-colors">
                    Privacy Policy
                  </a>
                </li>

                <li>
                  <a href="/support" onClick={go('/support')} className="hover:text-[#B7F52A] transition-colors">
                    Help & Support
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-xs font-bold text-white mb-3.5 uppercase tracking-wider">
                Services
              </h4>

              <ul className="space-y-2 text-xs text-[#B8B8B8]">
                <li>Instant Doorstep Auto Booking</li>
                <li>Scheduled Daily Commutes</li>
                <li>Fixed Transparent Routes</li>
                <li>Intercity Car & Trip Booking</li>
                <li>Instant Cashless &amp; Direct Settlement</li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-xs font-bold text-white mb-3.5 uppercase tracking-wider">
                Support
              </h4>

              <ul className="space-y-2.5 text-xs text-[#B8B8B8]">
                <li className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#151515] border border-[#2A2A2A] flex items-center justify-center text-[#B7F52A]">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-[#B8B8B8]">Support Email</div>
                    <a href="mailto:supportclik2go@gmail.com" className="font-semibold text-white hover:text-[#B7F52A] transition-colors">
                      supportclik2go@gmail.com
                    </a>
                  </div>
                </li>

                <li className="pt-1">
                  <a
                    href="/support"
                    onClick={go('/support')}
                    className="text-xs font-bold text-[#B7F52A] hover:underline flex items-center gap-1"
                  >
                    Visit Support Desk →
                  </a>
                </li>
              </ul>
            </div>

          </div>
        )}

        {/* Global Copyright & Legal Links Bar (Preserved on all pages) */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#B8B8B8] ${!isDashboardPage ? 'border-t border-[#2A2A2A] mt-8 pt-5' : ''}`}>
          <div>
            © {new Date().getFullYear()} <strong className="text-white">Clik2Go</strong>. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px]">
            <a
              href="/kalikiri-auto-booking"
              onClick={go('/kalikiri-auto-booking')}
              className="hover:text-[#B7F52A] transition-colors py-1"
            >
              Auto Booking
            </a>
            <span>•</span>
            <a
              href="/outstation-trips"
              onClick={go('/outstation-trips')}
              className="hover:text-[#B7F52A] transition-colors py-1"
            >
              Outstation Trips
            </a>
            <span>•</span>
            <a
              href="/drivers"
              onClick={go('/drivers')}
              className="hover:text-[#B7F52A] transition-colors py-1"
            >
              Drivers
            </a>
            <span>•</span>
            <a
              href="/support"
              onClick={go('/support')}
              className="hover:text-[#B7F52A] transition-colors py-1"
            >
              Help & Support
            </a>
            <span>•</span>
            <a
              href="/terms"
              onClick={go('/terms')}
              className="hover:text-[#B7F52A] transition-colors py-1"
            >
              Terms & Conditions
            </a>
            <span>•</span>
            <a
              href="/privacy"
              onClick={go('/privacy')}
              className="hover:text-[#B7F52A] transition-colors py-1"
            >
              Privacy Policy
            </a>
            <span>•</span>
            <a href="https://clik2go.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#B7F52A] transition-colors py-1">
              clik2go.in
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
