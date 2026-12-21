import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  CreditCard,
  Info,
} from 'lucide-react';

interface OutstationTripsPageProps {
  navigate: (path: string) => void;
}

export const OutstationTripsPage: React.FC<OutstationTripsPageProps> = ({ navigate }) => {
  const go = (path: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-[#0B1733] text-white py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href="/"
            onClick={go('/')}
            className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-2 rounded-xl bg-[#12254F] border border-white/15 text-xs font-bold text-[#D4DEF0] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#FA6F09]" />
            <span>Back to Home</span>
          </a>
          <a
            href="/kalikiri-auto-booking"
            onClick={go('/kalikiri-auto-booking')}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-bold text-[#FA6F09] hover:text-[#FFB37A]"
          >
            <span>Kalikiri Auto Booking</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <header className="rounded-3xl bg-gradient-to-br from-[#12254F] to-[#1A346C] border border-white/15 p-6 sm:p-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FA6F09]/15 border border-[#FA6F09]/40 text-[#FFB37A] text-xs font-bold">
            <Compass className="w-3.5 h-3.5 text-[#FA6F09]" />
            <span>Custom Quote &amp; Direct Manual Payment</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Outstation Car Trip Requests
          </h1>
          <p className="text-sm sm:text-base text-[#D4DEF0] leading-relaxed">
            Planning a car trip outside the local Kalikiri auto-rickshaw zone? Submit your trip
            request on Clik2Go to receive a custom quote from the platform owner. All outstation
            confirmations and quotes are handled individually before you commit.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/dashboard?tab=trips"
              onClick={go('/dashboard?tab=trips')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#FA6F09] hover:bg-[#E06004] text-white font-bold text-sm transition-colors"
            >
              <span>Request a Trip</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/login"
              onClick={go('/login')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
            >
              <span>Log In to Track Quotes</span>
            </a>
          </div>
        </header>

        <section className="rounded-3xl bg-[#12254F] border border-white/15 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Step-by-Step Outstation Booking Process
          </h2>
          <ol className="space-y-4 text-sm text-[#D4DEF0]">
            {[
              {
                title: 'Submit Your Trip Request',
                text: 'Log in and enter your planned destinations/stops, travel date, pickup time, number of passengers, and trip duration.',
              },
              {
                title: 'Owner Review & Contact',
                text: 'The Clik2Go owner reviews availability and contacts you directly to discuss your trip details.',
              },
              {
                title: 'Receive an Agreed Quote',
                text: 'The owner updates your trip request in Clik2Go with the agreed quote amount.',
              },
              {
                title: 'Accept the Quote',
                text: 'Review the quote under My Outstation Trips and accept it inside your account when you are ready to proceed.',
              },
              {
                title: 'Pay the Owner Directly',
                text: 'Outstation trips do not use an in-app payment gateway checkout. Pay the owner directly outside the app using UPI or bank transfer.',
              },
              {
                title: 'Payment Status Updated',
                text: 'Once the owner confirms receipt of your direct payment, your trip payment status is marked as PAID in your account.',
              },
            ].map((item, idx) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex w-7 h-7 rounded-lg bg-[#FA6F09] text-white text-xs font-black items-center justify-center flex-shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#D4DEF0] leading-relaxed mt-0.5">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-3xl bg-[#12254F] border border-white/15 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#FA6F09]">
            <CreditCard className="w-5 h-5" />
            <h2 className="text-xl font-bold text-white">How Payment Differs from Daily Rides</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl bg-[#0B1733] border border-white/10 p-4 space-y-1.5">
              <h3 className="font-bold text-white">Outstation Car Trips</h3>
              <p className="text-[#D4DEF0] leading-relaxed">
                Uses <strong className="text-white">direct manual payment to the owner</strong>{' '}
                outside the app after quote acceptance. Status changes to PAID when verified and
                marked by the owner.
              </p>
            </div>
            <div className="rounded-2xl bg-[#0B1733] border border-white/10 p-4 space-y-1.5">
              <h3 className="font-bold text-white">Daily Auto Rides</h3>
              <p className="text-[#D4DEF0] leading-relaxed">
                Paid directly to the{' '}
                <strong className="text-white">assigned driver using Cash or UPI</strong>. The
                driver confirms payment received in the driver app. (Any Google Pay launcher opens
                the app without a pre-filled payment.)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-[#B8C7E2] pt-2">
            <Info className="w-4 h-4 text-[#FA6F09] flex-shrink-0 mt-0.5" />
            <span>
              Trip availability, destination confirmation, and pricing are finalized on a
              per-request basis after owner review. No routes or fixed intercity fares are
              guaranteed until a quote is issued and confirmed.
            </span>
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#12254F] border border-white/15 p-5 text-xs sm:text-sm text-[#D4DEF0]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#FA6F09]" />
            <span>Already submitted a request? Check its status under My Outstation Trips.</span>
          </div>
          <a
            href="/my-outstation-trips"
            onClick={go('/my-outstation-trips')}
            className="font-bold text-[#FA6F09] hover:underline"
          >
            View My Outstation Trips →
          </a>
        </section>
      </div>
    </div>
  );
};
