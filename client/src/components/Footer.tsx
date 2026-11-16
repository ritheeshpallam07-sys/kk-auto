import React from 'react';
import { Logo } from './Logo';
import { Phone, Mail, Globe, ShieldCheck } from 'lucide-react';

interface FooterProps {
  navigate: (path: string) => void;
  currentPath?: string;
}

export const Footer: React.FC<FooterProps> = ({ navigate, currentPath }) => {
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
    <footer className="bg-[#0B0B0D] text-[#A1A1AA] border-t border-[#303034] safe-bottom">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">

        {/* Marketing columns (Quick Links, Services, Support) - Omitted from dashboard & profile pages */}
        {!isDashboardPage && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8">

            {/* Brand */}
            <div className="space-y-3.5">
              <Logo size="md" showTagline={false} />

              <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-xs">
                Fast, dependable, and transparent auto-rickshaw rides with point-to-point fixed fares. Your ride is always just a tap away.
              </p>

              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <ShieldCheck className="w-4 h-4 text-[#C6FF3D]" />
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
                  <button
                    onClick={() => navigate('/')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    Home
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => navigate('/book')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    Book an Auto
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => navigate('/my-daily-rides')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    My Daily Rides
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => navigate('/my-outstation-trips')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    My Outstation Trips
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => navigate('/all-rides')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    All Rides
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => navigate('/profile')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    Profile & Settings
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => navigate('/terms')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    Terms & Conditions
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => navigate('/privacy')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>

                <li>
                  <button
                    onClick={() => navigate('/support')}
                    className="hover:text-[#C6FF3D] transition-colors"
                  >
                    Help & Support
                  </button>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-xs font-bold text-white mb-3.5 uppercase tracking-wider">
                Services
              </h4>

              <ul className="space-y-2 text-xs text-[#A1A1AA]">
                <li>Instant Doorstep Auto Booking</li>
                <li>Scheduled Daily Commutes</li>
                <li>Fixed Transparent Routes</li>
                <li>Intercity Car & Trip Booking</li>
                <li>Instant Cashless & Online Checkout</li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h4 className="text-xs font-bold text-white mb-3.5 uppercase tracking-wider">
                Support
              </h4>

              <ul className="space-y-2.5 text-xs text-[#A1A1AA]">
                <li className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#171719] border border-[#303034] flex items-center justify-center text-[#C6FF3D]">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-[#A1A1AA]">Helpline</div>
                    <span className="font-semibold text-white">24/7 Booking Support</span>
                  </div>
                </li>

                <li className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#171719] border border-[#303034] flex items-center justify-center text-[#C6FF3D]">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-[#A1A1AA]">Email</div>
                    <a href="mailto:supportclik2go@gmail.com" className="font-semibold text-white hover:text-[#C6FF3D] transition-colors">
                      supportclik2go@gmail.com
                    </a>
                  </div>
                </li>

                <li className="pt-1">
                  <button
                    onClick={() => navigate('/support')}
                    className="text-xs font-bold text-[#C6FF3D] hover:underline flex items-center gap-1"
                  >
                    Visit Support Desk →
                  </button>
                </li>
              </ul>
            </div>

          </div>
        )}

        {/* Global Copyright & Legal Links Bar (Preserved on all pages) */}
        <div className={`flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A1A1AA] ${!isDashboardPage ? 'border-t border-[#303034] mt-8 pt-5' : ''}`}>
          <div>
            © {new Date().getFullYear()} <strong className="text-white">Clik2Go</strong>. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px]">
            <button
              onClick={() => navigate('/support')}
              className="hover:text-[#C6FF3D] transition-colors"
            >
              Help & Support
            </button>
            <span>•</span>
            <button
              onClick={() => navigate('/terms')}
              className="hover:text-[#C6FF3D] transition-colors"
            >
              Terms & Conditions
            </button>
            <span>•</span>
            <button
              onClick={() => navigate('/privacy')}
              className="hover:text-[#C6FF3D] transition-colors"
            >
              Privacy Policy
            </button>
            <span>•</span>
            <a href="https://clik2go.in" target="_blank" rel="noopener noreferrer" className="hover:text-[#C6FF3D] transition-colors">
              clik2go.in
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
