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
            href="/kalikiri-auto-booking"
            onClick={go('/kalikiri-auto-booking')}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-bold text-[#B7F52A] hover:text-[#D2FA72]"
          >
            <span>Kalikiri Auto Booking</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <header className="rounded-3xl bg-gradient-to-br from-[#151515] to-[#1B1B1B] border border-white/15 p-6 sm:p-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B7F52A]/15 border border-[#B7F52A]/40 text-[#D2FA72] text-xs font-bold">
            <Compass className="w-3.5 h-3.5 text-[#B7F52A]" />
            <span>Custom Quote &amp; Direct Manual Payment</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Outstation Car Trip Requests
          </h1>
          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            Planning a car trip outside the local Kalikiri auto-rickshaw zone? Submit your trip
            request on Clik2Go to receive a custom quote from the platform owner. All outstation
            confirmations and quotes are handled individually before you commit.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/dashboard?tab=trips"
              onClick={go('/dashboard?tab=trips')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#B7F52A] hover:bg-[#A6E619] text-[#090909] font-bold text-sm transition-colors"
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

        <section className="rounded-3xl bg-[#151515] border border-white/15 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            Step-by-Step Outstation Booking Process
          </h2>
          <ol className="space-y-4 text-sm text-[#B8B8B8]">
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
                <span className="mt-0.5 inline-flex w-7 h-7 rounded-lg bg-[#B7F52A] text-[#090909] text-xs font-black items-center justify-center flex-shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#B8B8B8] leading-relaxed mt-0.5">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="rounded-3xl bg-[#151515] border border-white/15 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-[#B7F52A]">
            <CreditCard className="w-5 h-5" />
            <h2 className="text-xl font-bold text-white">How Payment Differs from Daily Rides</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="rounded-2xl bg-[#090909] border border-white/10 p-4 space-y-1.5">
              <h3 className="font-bold text-white">Outstation Car Trips</h3>
              <p className="text-[#B8B8B8] leading-relaxed">
                Uses <strong className="text-white">direct manual payment to the owner</strong>{' '}
                outside the app after quote acceptance. Status changes to PAID when verified and
                marked by the owner.
              </p>
            </div>
            <div className="rounded-2xl bg-[#090909] border border-white/10 p-4 space-y-1.5">
              <h3 className="font-bold text-white">Daily Auto Rides</h3>
              <p className="text-[#B8B8B8] leading-relaxed">
                Paid directly to the{' '}
                <strong className="text-white">assigned driver using Cash or UPI</strong>. The
                driver confirms payment received in the driver app. (Any Google Pay launcher opens
                the app without a pre-filled payment.)
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-[#B8B8B8] pt-2">
            <Info className="w-4 h-4 text-[#B7F52A] flex-shrink-0 mt-0.5" />
            <span>
              Trip availability, destination confirmation, and pricing are finalized on a
              per-request basis after owner review. No routes or fixed intercity fares are
              guaranteed until a quote is issued and confirmed.
            </span>
          </div>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#151515] border border-white/15 p-5 text-xs sm:text-sm text-[#B8B8B8]">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#B7F52A]" />
            <span>Already submitted a request? Check its status under My Outstation Trips.</span>
          </div>
          <a
            href="/my-outstation-trips"
            onClick={go('/my-outstation-trips')}
            className="font-bold text-[#B7F52A] hover:underline"
          >
            View My Outstation Trips →
          </a>
        </section>
      </div>
    </div>
  );
};
