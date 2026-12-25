import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Car,
  CheckCircle2,
  CreditCard,
  IndianRupee,
  MapPin,
  XCircle,
} from 'lucide-react';

interface KalikiriAutoBookingPageProps {
  navigate: (path: string) => void;
}

export const KalikiriAutoBookingPage: React.FC<KalikiriAutoBookingPageProps> = ({ navigate }) => {
  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-[#090909] text-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            onClick={go('/')}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#151515] border border-white/15 text-xs font-bold text-[#B8B8B8] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#B7F52A]" />
            <span>Back to Home</span>
          </a>
          <a
            href="/outstation-trips"
            onClick={go('/outstation-trips')}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-bold text-[#B7F52A] hover:text-[#D2FA72]"
          >
            <span>Outstation Trip Requests</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <header className="rounded-3xl bg-gradient-to-br from-[#151515] to-[#1B1B1B] border border-white/15 p-6 sm:p-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B7F52A]/15 border border-[#B7F52A]/40 text-[#D2FA72] text-xs font-bold">
            <MapPin className="w-3.5 h-3.5 text-[#B7F52A]" />
            <span>Kalikiri, Annamayya District, Andhra Pradesh</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Kalikiri Auto-Rickshaw Booking
          </h1>
          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            Book point-to-point auto-rickshaw rides within Kalikiri and its authorized local route
            zones. Fares are displayed upfront based on rates approved by the local drivers’
            committee before you confirm a request.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/book"
              onClick={go('/book')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#B7F52A] hover:bg-[#A6E619] text-[#090909] font-bold text-sm transition-colors"
            >
              <Car className="w-4 h-4" />
              <span>Book an Auto</span>
            </a>
            <a
              href="/register"
              onClick={go('/register')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
            >
              <span>Create Customer Account</span>
            </a>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-[#151515] border border-white/15 p-5 space-y-2.5">
            <IndianRupee className="w-5 h-5 text-[#B7F52A]" />
            <h2 className="text-base font-bold text-white">Fixed Committee Fares</h2>
            <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
              Upfront zone-to-zone pricing follows tariffs established with the local drivers’
              committee, without surge multipliers or hidden night-time platform markups.
            </p>
          </div>
          <div className="rounded-2xl bg-[#151515] border border-white/15 p-5 space-y-2.5">
            <XCircle className="w-5 h-5 text-[#B7F52A]" />
            <h2 className="text-base font-bold text-white">Pre-Assignment Cancellation</h2>
            <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
              Riders may cancel a request free of charge while the booking remains in the searching
              state before a driver is assigned.
            </p>
          </div>
          <div className="rounded-2xl bg-[#151515] border border-white/15 p-5 space-y-2.5">
            <CreditCard className="w-5 h-5 text-[#B7F52A]" />
            <h2 className="text-base font-bold text-white">Daily Ride Payments</h2>
            <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">
              Pay the assigned driver directly using Cash or UPI after your ride. The driver
              confirms payment received in the driver app. Any Google Pay launcher shown opens the
              app without a pre-filled payment.
            </p>
          </div>
        </section>

        <section className="rounded-3xl bg-[#151515] border border-white/15 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-white">How Local Booking Works</h2>
          <ol className="space-y-3 text-sm text-[#B8B8B8]">
            {[
              'Sign in to your Clik2Go customer account or register a new account.',
              'Open Book Auto and select pickup and destination locations inside the Kalikiri service perimeter.',
              'Review the upfront fare displayed for your selected route and passenger count.',
              'Confirm your booking. Available verified local drivers receive the request for acceptance.',
              'Once assigned, track ride stages in your booking status screen, pay the driver directly via Cash or UPI, and wait for the driver to confirm receipt.',
            ].map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex w-6 h-6 rounded-md bg-[#B7F52A] text-[#090909] text-xs font-black items-center justify-center flex-shrink-0">
                  {i + 1}
                </span>
                <span className="leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-3xl bg-[#151515] border border-white/15 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-bold text-white">Service Area Note</h2>
          <p className="text-sm text-[#B8B8B8] leading-relaxed flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#B7F52A] flex-shrink-0 mt-0.5" />
            <span>
              Local auto-rickshaw bookings are valid only for pickups and destinations within the
              authorized route zones of Kalikiri, Annamayya District, Andhra Pradesh. For travel
              beyond the local perimeter, submit an{' '}
              <a
                href="/outstation-trips"
                onClick={go('/outstation-trips')}
                className="text-[#B7F52A] font-semibold hover:underline"
              >
                outstation car trip request
              </a>
              .
            </span>
          </p>
          <p className="text-xs text-[#B8B8B8]">
            Need help? Read our{' '}
            <a
              href="/terms"
              onClick={go('/terms')}
              className="text-[#B7F52A] hover:underline font-semibold"
            >
              Terms &amp; Conditions
            </a>{' '}
            or visit{' '}
            <a
              href="/support"
              onClick={go('/support')}
              className="text-[#B7F52A] hover:underline font-semibold"
            >
              Help &amp; Support
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};
