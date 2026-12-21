import React from 'react';
import {
  ArrowRight,
  Car,
  Compass,
  CreditCard,
  IndianRupee,
  LifeBuoy,
  Mail,
  MapPin,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';

interface PublicHomePageProps {
  navigate: (path: string) => void;
}

export const PublicHomePage: React.FC<PublicHomePageProps> = ({ navigate }) => {
  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="bg-[#0B1733] text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#12254F] via-[#12254F] to-[#0B1733] border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FA6F09]/15 border border-[#FA6F09]/40 text-[#FFB37A] text-xs font-bold tracking-wide">
                <MapPin className="w-3.5 h-3.5 text-[#FA6F09]" />
                <span>Kalikiri, Annamayya District, Andhra Pradesh</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight text-white">
                Auto-Rickshaw &amp; Outstation Ride Booking in{' '}
                <span className="text-[#FA6F09]">Kalikiri</span>
              </h1>

              <p className="text-base sm:text-lg text-[#D4DEF0] leading-relaxed max-w-2xl">
                Clik2Go is a local digital booking platform for point-to-point auto-rickshaw rides
                and outstation car trip requests in Kalikiri, Annamayya District, Andhra Pradesh.
                Check upfront fares before booking and manage your rides in one place.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3 pt-2">
                <a
                  href="/login"
                  onClick={go('/login')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-[#FA6F09] hover:bg-[#E06004] text-white font-bold text-sm transition-colors shadow-lg"
                >
                  <span>Log In to Book</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/register"
                  onClick={go('/register')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition-colors"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create Account</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-[#D4DEF0]">
                <a
                  href="/kalikiri-auto-booking"
                  onClick={go('/kalikiri-auto-booking')}
                  className="inline-flex items-center min-h-[36px] hover:text-[#FA6F09] underline underline-offset-4 transition-colors"
                >
                  Kalikiri Auto Booking
                </a>
                <a
                  href="/outstation-trips"
                  onClick={go('/outstation-trips')}
                  className="inline-flex items-center min-h-[36px] hover:text-[#FA6F09] underline underline-offset-4 transition-colors"
                >
                  Outstation Trip Requests
                </a>
                <a
                  href="/drivers"
                  onClick={go('/drivers')}
                  className="inline-flex items-center min-h-[36px] hover:text-[#FA6F09] underline underline-offset-4 transition-colors"
                >
                  Driver Registration
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl border-b-8 border-[#FA6F09] text-center space-y-4">
                <img
                  src="/c2g-logo-full.png"
                  alt="Clik2Go (C2G) — Your Ride, Just a Click Away"
                  width={320}
                  height={160}
                  className="w-full h-auto max-w-[260px] mx-auto"
                />
                <p className="text-xs font-semibold text-[#12254F]/80">
                  Local auto booking &amp; outstation car trip coordination for Kalikiri.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Core Services */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
            Two Ways to Travel with Clik2Go
          </h2>
          <p className="text-sm sm:text-base text-[#D4DEF0]">
            Built around clear booking steps and separate payment workflows for local daily rides
            and longer outstation trips.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#12254F] border border-white/15 p-6 sm:p-8 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#FA6F09]/15 border border-[#FA6F09]/40 text-[#FA6F09] flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Kalikiri Daily Auto Booking</h3>
            <p className="text-sm text-[#D4DEF0] leading-relaxed">
              Request point-to-point auto-rickshaw rides within Kalikiri and its authorized local
              route zones. Your fare is calculated upfront from committee-approved zone tariffs
              before you confirm the ride.
            </p>
            <p className="text-xs text-[#B8C7E2] leading-relaxed">
              <strong className="text-white">Payment workflow:</strong> Pay the assigned driver
              directly using Cash or UPI upon completing your ride. The driver confirms payment
              received in the driver app.
            </p>
            <a
              href="/kalikiri-auto-booking"
              onClick={go('/kalikiri-auto-booking')}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-bold text-[#FA6F09] hover:text-[#FFB37A] transition-colors"
            >
              <span>Explore Kalikiri Auto Booking</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="rounded-3xl bg-[#12254F] border border-white/15 p-6 sm:p-8 space-y-4">
            <div className="w-11 h-11 rounded-2xl bg-[#FA6F09]/15 border border-[#FA6F09]/40 text-[#FA6F09] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold text-white">Outstation Car Trip Requests</h3>
            <p className="text-sm text-[#D4DEF0] leading-relaxed">
              Submit your planned trip details—including dates, passenger count, and stops—through
              the Clik2Go trip request form. The owner reviews your request and sends an agreed
              quote directly in your account.
            </p>
            <p className="text-xs text-[#B8C7E2] leading-relaxed">
              <strong className="text-white">Payment workflow:</strong> Outstation trips use direct
              manual payment to the owner (outside the app) after you accept the quote. The owner
              marks your trip as paid once received.
            </p>
            <a
              href="/outstation-trips"
              onClick={go('/outstation-trips')}
              className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-bold text-[#FA6F09] hover:text-[#FFB37A] transition-colors"
            >
              <span>How Outstation Booking Works</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* How Booking Works */}
      <section className="bg-[#12254F]/60 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              How Booking Works
            </h2>
            <p className="text-sm sm:text-base text-[#D4DEF0]">
              Simple steps for everyday local auto rides inside Kalikiri.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: '1',
                title: 'Sign In or Register',
                text: 'Create a customer account or log in to access pickup booking and your ride history.',
              },
              {
                step: '2',
                title: 'Choose Pickup & Drop',
                text: 'Select pickup and destination points within the authorized Kalikiri service area.',
              },
              {
                step: '3',
                title: 'Review Fixed Fare',
                text: 'View the upfront fare calculated from local drivers’ committee-approved route rates.',
              },
              {
                step: '4',
                title: 'Ride & Pay',
                text: 'Track ride status once a verified driver accepts, then pay the driver directly using Cash or UPI and get confirmation in the app.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-[#0B1733] border border-white/15 p-5 space-y-3"
              >
                <span className="inline-flex w-8 h-8 rounded-lg bg-[#FA6F09] text-white font-black text-sm items-center justify-center">
                  {item.step}
                </span>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-[#D4DEF0] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Fare & Driver Policy */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#12254F] border border-white/15 p-6 space-y-3">
            <IndianRupee className="w-6 h-6 text-[#FA6F09]" />
            <h2 className="text-lg font-bold text-white">Committee-Approved Fares</h2>
            <p className="text-sm text-[#D4DEF0] leading-relaxed">
              Local auto fares follow fixed zone-to-zone rates established with the local drivers’
              committee—without surge multipliers or hidden platform markups.
            </p>
          </div>

          <div className="rounded-2xl bg-[#12254F] border border-white/15 p-6 space-y-3">
            <CreditCard className="w-6 h-6 text-[#FA6F09]" />
            <h2 className="text-lg font-bold text-white">Clear Payment Separation</h2>
            <p className="text-sm text-[#D4DEF0] leading-relaxed">
              Daily auto rides are paid directly to the driver using Cash or UPI, and the driver
              confirms receipt in the app. Outstation trips are paid directly to the owner via UPI
              or bank transfer after quote acceptance, and the owner confirms payment.
            </p>
          </div>

          <div className="rounded-2xl bg-[#12254F] border border-white/15 p-6 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#FA6F09]" />
            <h2 className="text-lg font-bold text-white">Driver Verification</h2>
            <p className="text-sm text-[#D4DEF0] leading-relaxed">
              Registered auto drivers submit vehicle and license information for administrative
              verification before dispatch access is enabled.
            </p>
          </div>
        </div>
      </section>

      {/* Driver Registration & Support */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-gradient-to-br from-[#12254F] to-[#1A346C] border border-white/15 p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-black text-white">Are You a Local Auto Driver?</h2>
            <p className="text-sm text-[#D4DEF0] leading-relaxed">
              Auto-rickshaw drivers operating in Kalikiri can submit a driver registration request
              with vehicle details, license information, and payout details for review.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="/register?role=driver"
                onClick={go('/register?role=driver')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-[#FA6F09] hover:bg-[#E06004] text-white font-bold text-sm transition-colors"
              >
                <span>Register as Driver</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/drivers"
                onClick={go('/drivers')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
              >
                <span>Driver Info</span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-[#12254F] border border-white/15 p-6 sm:p-8 space-y-4">
            <div className="inline-flex items-center gap-2 text-[#FA6F09] text-xs font-bold uppercase tracking-wider">
              <LifeBuoy className="w-4 h-4" />
              <span>Support Desk</span>
            </div>
            <h2 className="text-2xl font-black text-white">Need Help with a Ride or Account?</h2>
            <p className="text-sm text-[#D4DEF0] leading-relaxed">
              Email our support desk or sign in to submit a tracked in-app support ticket for
              booking, payment, refund, or account inquiries.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="mailto:supportclik2go@gmail.com"
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-bold text-[#FA6F09] hover:text-[#FFB37A] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>supportclik2go@gmail.com</span>
              </a>
              <a
                href="/support"
                onClick={go('/support')}
                className="inline-flex items-center gap-1.5 px-5 py-3 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
              >
                <span>Visit Help &amp; Support</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
