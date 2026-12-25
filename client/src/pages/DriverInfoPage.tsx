import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  FileBadge,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';

interface DriverInfoPageProps {
  navigate: (path: string) => void;
}

export const DriverInfoPage: React.FC<DriverInfoPageProps> = ({ navigate }) => {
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
            href="/support"
            onClick={go('/support')}
            className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-bold text-[#B7F52A] hover:text-[#D2FA72]"
          >
            <span>Help &amp; Support</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <header className="rounded-3xl bg-gradient-to-br from-[#151515] to-[#1B1B1B] border border-white/15 p-6 sm:p-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B7F52A]/15 border border-[#B7F52A]/40 text-[#D2FA72] text-xs font-bold">
            <ShieldCheck className="w-3.5 h-3.5 text-[#B7F52A]" />
            <span>Kalikiri Local Driver Onboarding</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
            Register as a Clik2Go Driver Partner
          </h1>
          <p className="text-sm sm:text-base text-[#B8B8B8] leading-relaxed">
            Auto-rickshaw drivers operating in Kalikiri, Annamayya District, Andhra Pradesh can
            create a driver partner account on Clik2Go. Every driver profile is reviewed and
            verified by our operations team before dispatch is enabled.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/register?role=driver"
              onClick={go('/register?role=driver')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#B7F52A] hover:bg-[#A6E619] text-[#090909] font-bold text-sm transition-colors"
            >
              <UserPlus className="w-4 h-4" />
              <span>Start Driver Registration</span>
            </a>
            <a
              href="/login"
              onClick={go('/login')}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm transition-colors"
            >
              <span>Driver Log In</span>
            </a>
          </div>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-2xl bg-[#151515] border border-white/15 p-6 space-y-3">
            <FileBadge className="w-5 h-5 text-[#B7F52A]" />
            <h2 className="text-lg font-bold text-white">Details Needed to Register</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#B8B8B8] list-disc pl-5">
              <li>Full name, valid email address, and 10-digit mobile number</li>
              <li>Auto registration number and vehicle model</li>
              <li>Driving license details</li>
              <li>At least one payout method (UPI ID or bank account with IFSC)</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-[#151515] border border-white/15 p-6 space-y-3">
            <ClipboardCheck className="w-5 h-5 text-[#B7F52A]" />
            <h2 className="text-lg font-bold text-white">Verification &amp; Approval Process</h2>
            <ol className="space-y-2 text-xs sm:text-sm text-[#B8B8B8] list-decimal pl-5">
              <li>Submit the online driver registration form and agree to Clik2Go terms.</li>
              <li>Complete email verification if prompted for your account.</li>
              <li>Wait for operations verification of your vehicle and license details.</li>
              <li>Once approved, access the Driver Console to view requests and ride history.</li>
            </ol>
          </div>
        </section>

        <section className="rounded-3xl bg-[#151515] border border-white/15 p-6 sm:p-8 space-y-3 text-sm text-[#B8B8B8]">
          <h2 className="text-xl font-bold text-white">Independent Driver Responsibility</h2>
          <p className="leading-relaxed">
            As described in our{' '}
            <a
              href="/terms"
              onClick={go('/terms')}
              className="text-[#B7F52A] font-semibold hover:underline"
            >
              Terms &amp; Conditions
            </a>
            , driver partners operate as independent transport providers and are responsible for
            valid vehicle documentation, licensing, road safety compliance, and honoring
            committee-approved fares on accepted rides.
          </p>
          <p className="text-xs text-[#B8B8B8]">
            Questions about registration or verification? Email{' '}
            <a
              href="mailto:supportclik2go@gmail.com"
              className="text-[#B7F52A] font-semibold hover:underline"
            >
              supportclik2go@gmail.com
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
};
