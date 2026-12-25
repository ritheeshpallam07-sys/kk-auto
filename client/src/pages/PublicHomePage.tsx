import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  CheckCircle2,
  Compass,
  CreditCard,
  IndianRupee,
  LifeBuoy,
  LogIn,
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
    <div className="bg-[#090909] text-white selection:bg-[#B7F52A] selection:text-[#090909]">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.08]">
        {/* Subtle ambient background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-[460px] h-[460px] rounded-full bg-[#B7F52A]/[0.11] blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-32 w-[360px] h-[360px] rounded-full bg-[#B7F52A]/[0.05] blur-[110px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Hero Copy & CTAs */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-7">
              <div className="c2g-fade-up inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#151515] border border-white/[0.1] text-xs font-semibold text-[#B8B8B8] tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B7F52A] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B7F52A]" />
                </span>
                <MapPin className="w-3.5 h-3.5 text-[#B7F52A] flex-shrink-0" />
                <span>Kalikiri, Annamayya District, Andhra Pradesh</span>
              </div>

              <h1 className="c2g-fade-up c2g-delay-1 text-4xl sm:text-5xl lg:text-[3.5rem] font-black tracking-[-0.03em] leading-[1.08] text-white">
                Auto-Rickshaw &amp; Outstation Ride Booking in{' '}
                <span className="text-[#B7F52A]">Kalikiri</span>
              </h1>

              <p className="c2g-fade-up c2g-delay-2 text-base sm:text-lg text-[#B8B8B8] leading-relaxed max-w-2xl">
                Clik2Go is a local digital booking platform for point-to-point auto-rickshaw rides
                and outstation car trip requests in Kalikiri, Annamayya District, Andhra Pradesh.
                Check upfront fares before booking and manage your rides in one place.
              </p>

              {/* Primary Ride Actions */}
              <div className="c2g-fade-up c2g-delay-2 flex flex-col sm:flex-row flex-wrap gap-3.5 pt-1">
                <a
                  href="/book"
                  onClick={go('/book')}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-2xl bg-[#B7F52A] hover:bg-[#a6e619] text-[#090909] font-extrabold text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5 shadow-[0_0_28px_-6px_rgba(183,245,42,0.55)]"
                >
                  <Car className="w-4 h-4" />
                  <span>Book Auto</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="/outstation-trips"
                  onClick={go('/outstation-trips')}
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[52px] rounded-2xl bg-[#151515] hover:bg-[#1e1e1e] border border-white/[0.14] hover:border-[#B7F52A]/60 text-white font-bold text-sm tracking-tight transition-all duration-200 hover:-translate-y-0.5"
                >
                  <Compass className="w-4 h-4 text-[#B7F52A]" />
                  <span>Outstation Trip</span>
                  <ArrowUpRight className="w-4 h-4 text-[#B8B8B8] transition-colors group-hover:text-[#B7F52A]" />
                </a>
              </div>

              {/* Account & Guide Links */}
              <div className="c2g-fade-up c2g-delay-3 flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs sm:text-[13px] font-semibold text-[#B8B8B8]">
                <a
                  href="/login"
                  onClick={go('/login')}
                  className="inline-flex items-center gap-1.5 min-h-[36px] text-white hover:text-[#B7F52A] transition-colors"
                >
                  <LogIn className="w-3.5 h-3.5 text-[#B7F52A]" />
                  <span>Log In</span>
                </a>
                <span className="text-white/20" aria-hidden="true">|</span>
                <a
                  href="/register"
                  onClick={go('/register')}
                  className="inline-flex items-center gap-1.5 min-h-[36px] text-white hover:text-[#B7F52A] transition-colors"
                >
                  <UserPlus className="w-3.5 h-3.5 text-[#B7F52A]" />
                  <span>Create Account</span>
                </a>
                <span className="hidden sm:inline text-white/20" aria-hidden="true">|</span>
                <a
                  href="/kalikiri-auto-booking"
                  onClick={go('/kalikiri-auto-booking')}
                  className="inline-flex items-center min-h-[36px] hover:text-[#B7F52A] transition-colors"
                >
                  Auto Booking Guide
                </a>
                <span className="hidden sm:inline text-white/20" aria-hidden="true">|</span>
                <a
                  href="/drivers"
                  onClick={go('/drivers')}
                  className="inline-flex items-center min-h-[36px] hover:text-[#B7F52A] transition-colors"
                >
                  Driver Registration
                </a>
              </div>
            </div>

            {/* Hero Right: C2G Brand Showcase Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end c2g-fade-up c2g-delay-2">
              <div className="relative w-full max-w-md c2g-float">
                <div
                  aria-hidden="true"
                  className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-[#B7F52A]/40 via-white/10 to-transparent blur-[1px]"
                />
                <div className="relative rounded-[2rem] bg-[#151515] border border-white/[0.1] p-6 sm:p-8 shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] space-y-6">
                  {/* Top Bar */}
                  <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-[#B8B8B8]">
                    <span>Official Platform</span>
                    <span className="inline-flex items-center gap-1.5 text-[#B7F52A]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B7F52A]" />
                      Kalikiri
                    </span>
                  </div>

                  {/* Crisp White Logo Plaque preserving exact C2G colors */}
                  <div className="rounded-2xl bg-white px-6 py-8 sm:px-8 sm:py-10 shadow-inner flex items-center justify-center">
                    <img
                      src="/c2g-logo-full.png"
                      alt="Clik2Go (C2G) — Your Ride, Just a Click Away"
                      width={320}
                      height={160}
                      className="w-full h-auto max-w-[260px] object-contain"
                    />
                  </div>

                  {/* Verified Platform Highlights */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                    {[
                      { label: 'Fixed', sub: 'Zone Fares' },
                      { label: 'Direct', sub: 'Cash & UPI' },
                      { label: 'Verified', sub: 'Drivers' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl bg-[#090909] border border-white/[0.08] py-3 px-2"
                      >
                        <div className="text-xs sm:text-sm font-extrabold text-[#B7F52A]">
                          {item.label}
                        </div>
                        <div className="text-[11px] text-[#B8B8B8] mt-0.5">{item.sub}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Core Services */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7F52A]">
              Ride Options
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-[-0.02em]">
              Two Ways to Travel with Clik2Go
            </h2>
            <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
              Built around clear booking steps and separate payment workflows for local daily rides
              and longer outstation trips.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Daily Auto Card */}
          <div className="group relative rounded-3xl bg-[#151515] border border-white/[0.09] hover:border-[#B7F52A]/45 p-7 sm:p-9 space-y-5 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#B7F52A]/12 border border-[#B7F52A]/30 text-[#B7F52A] flex items-center justify-center">
                <Car className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#090909] border border-white/[0.08] text-[#B8B8B8]">
                Local Rides
              </span>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Kalikiri Daily Auto Booking
              </h3>
              <p className="text-sm text-[#B8B8B8] leading-relaxed">
                Request point-to-point auto-rickshaw rides within Kalikiri and its authorized local
                route zones. Your fare is calculated upfront from committee-approved zone tariffs
                before you confirm the ride.
              </p>
            </div>

            <div className="rounded-2xl bg-[#090909] border border-white/[0.08] p-4 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#B7F52A] flex-shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-[#B8B8B8] leading-relaxed">
                <strong className="text-white">Payment workflow:</strong> Pay the assigned driver
                directly using Cash or UPI upon completing your ride. The driver confirms payment
                received in the driver app.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="/book"
                onClick={go('/book')}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#B7F52A] hover:bg-[#a6e619] text-[#090909] font-bold text-xs sm:text-sm transition-colors"
              >
                <span>Book Auto</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/kalikiri-auto-booking"
                onClick={go('/kalikiri-auto-booking')}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-white hover:text-[#B7F52A] transition-colors"
              >
                <span>Explore Auto Booking</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Outstation Card */}
          <div className="group relative rounded-3xl bg-[#151515] border border-white/[0.09] hover:border-[#B7F52A]/45 p-7 sm:p-9 space-y-5 transition-all duration-300 hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-2xl bg-[#B7F52A]/12 border border-[#B7F52A]/30 text-[#B7F52A] flex items-center justify-center">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[#090909] border border-white/[0.08] text-[#B8B8B8]">
                Car Trips
              </span>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Outstation Car Trip Requests
              </h3>
              <p className="text-sm text-[#B8B8B8] leading-relaxed">
                Submit your planned trip details—including dates, passenger count, and stops—through
                the Clik2Go trip request form. The owner reviews your request and sends an agreed
                quote directly in your account.
              </p>
            </div>

            <div className="rounded-2xl bg-[#090909] border border-white/[0.08] p-4 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#B7F52A] flex-shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-[#B8B8B8] leading-relaxed">
                <strong className="text-white">Payment workflow:</strong> Outstation trips use direct
                manual payment to the owner via UPI or bank transfer after you accept the quote.
                The owner marks your trip as paid once received.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="/outstation-trips"
                onClick={go('/outstation-trips')}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#090909] hover:bg-[#1f1f1f] border border-white/[0.15] hover:border-[#B7F52A]/60 text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <span>Outstation Trip</span>
                <ArrowRight className="w-4 h-4 text-[#B7F52A]" />
              </a>
              <a
                href="/dashboard?tab=trips"
                onClick={go('/dashboard?tab=trips')}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-white hover:text-[#B7F52A] transition-colors"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How Booking Works */}
      <section className="bg-[#151515]/60 border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7F52A]">
              Step by Step
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-[-0.02em]">
              How Booking Works
            </h2>
            <p className="text-sm sm:text-base text-[#B8B8B8]">
              Simple, transparent steps for everyday local auto rides inside Kalikiri.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                step: '01',
                title: 'Sign In or Register',
                text: 'Create a customer account or log in to access pickup booking and your ride history.',
              },
              {
                step: '02',
                title: 'Choose Pickup & Drop',
                text: 'Select pickup and destination points within the authorized Kalikiri service area.',
              },
              {
                step: '03',
                title: 'Review Fixed Fare',
                text: 'View the upfront fare calculated from local drivers’ committee-approved route rates.',
              },
              {
                step: '04',
                title: 'Ride & Pay',
                text: 'Track ride status once a verified driver accepts, then pay the driver directly using Cash or UPI and get confirmation in the app.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="group rounded-2xl bg-[#090909] border border-white/[0.08] hover:border-[#B7F52A]/40 p-6 space-y-4 transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 px-3 rounded-xl bg-[#B7F52A] text-[#090909] font-black text-xs items-center justify-center tracking-wider">
                    {item.step}
                  </span>
                  <div className="h-px flex-1 ml-3 bg-white/[0.08] group-hover:bg-[#B7F52A]/30 transition-colors" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Fare & Driver Policy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#B7F52A]">
            Transparency First
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-[-0.02em]">
            Clear Fares, Honest Payments, Verified Drivers
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-[#151515] border border-white/[0.08] hover:border-white/[0.18] p-6 sm:p-7 space-y-4 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-[#090909] border border-white/[0.08] text-[#B7F52A] flex items-center justify-center">
              <IndianRupee className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Committee-Approved Fares</h3>
            <p className="text-sm text-[#B8B8B8] leading-relaxed">
              Local auto fares follow fixed zone-to-zone rates established with the local drivers’
              committee—without surge multipliers or hidden platform markups.
            </p>
          </div>

          <div className="rounded-2xl bg-[#151515] border border-white/[0.08] hover:border-white/[0.18] p-6 sm:p-7 space-y-4 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-[#090909] border border-white/[0.08] text-[#B7F52A] flex items-center justify-center">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Clear Payment Separation</h3>
            <p className="text-sm text-[#B8B8B8] leading-relaxed">
              Daily auto rides are paid directly to the driver using Cash or UPI, and the driver
              confirms receipt in the app. Outstation trips are paid directly to the owner via UPI
              or bank transfer after quote acceptance, and the owner confirms payment.
            </p>
          </div>

          <div className="rounded-2xl bg-[#151515] border border-white/[0.08] hover:border-white/[0.18] p-6 sm:p-7 space-y-4 transition-colors">
            <div className="w-11 h-11 rounded-xl bg-[#090909] border border-white/[0.08] text-[#B7F52A] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Driver Verification</h3>
            <p className="text-sm text-[#B8B8B8] leading-relaxed">
              Registered auto drivers submit vehicle and license information for administrative
              verification before dispatch access is enabled.
            </p>
          </div>
        </div>
      </section>

      {/* Driver Registration & Support */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-3xl bg-[#151515] border border-white/[0.09] p-7 sm:p-9 space-y-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#B7F52A]/[0.08] blur-[70px]"
            />
            <div className="relative space-y-3">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#B7F52A]">
                Driver Partners
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Are You a Local Auto Driver?
              </h2>
              <p className="text-sm text-[#B8B8B8] leading-relaxed">
                Auto-rickshaw drivers operating in Kalikiri can submit a driver registration
                request with vehicle details, license information, and payout details for review.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3 pt-1">
              <a
                href="/register?role=driver"
                onClick={go('/register?role=driver')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#B7F52A] hover:bg-[#a6e619] text-[#090909] font-extrabold text-sm transition-colors"
              >
                <span>Register as Driver</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/drivers"
                onClick={go('/drivers')}
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[46px] rounded-xl bg-[#090909] hover:bg-[#1e1e1e] border border-white/[0.14] hover:border-[#B7F52A]/50 text-white font-bold text-sm transition-colors"
              >
                <span>Driver Info</span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-[#151515] border border-white/[0.09] p-7 sm:p-9 space-y-5">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-[#B7F52A] text-xs font-bold uppercase tracking-[0.16em]">
                <LifeBuoy className="w-4 h-4" />
                <span>Support Desk</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Need Help with a Ride or Account?
              </h2>
              <p className="text-sm text-[#B8B8B8] leading-relaxed">
                Email our support desk or sign in to submit a tracked in-app support ticket for
                booking, payment, refund, or account inquiries.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="mailto:supportclik2go@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-3 min-h-[46px] rounded-xl bg-[#090909] border border-white/[0.1] hover:border-[#B7F52A]/50 text-sm font-semibold text-[#B7F52A] hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>supportclik2go@gmail.com</span>
              </a>
              <a
                href="/support"
                onClick={go('/support')}
                className="inline-flex items-center gap-1.5 px-5 py-3 min-h-[46px] rounded-xl bg-[#090909] hover:bg-[#1e1e1e] border border-white/[0.14] hover:border-[#B7F52A]/50 text-white font-bold text-sm transition-colors"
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
