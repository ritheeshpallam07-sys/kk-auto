import React from 'react';
import { Logo } from '../components/Logo';
import {
  ShieldCheck,
  AlertTriangle,
  Mail,
  Phone,
  MapPin,
  Globe,
  UserCheck,
  ArrowLeft,
  ChevronRight
} from 'lucide-react';

interface TermsPageProps {
  navigate: (path: string) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ navigate }) => {
  return (
    <div className="min-h-screen bg-[#090909] text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8 safe-top safe-bottom">
      <div className="max-w-4xl mx-auto space-y-8">

        {/* Top Back Navigation */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-xs font-bold text-[#B8B8B8] hover:text-white transition-colors px-3 py-1.5 rounded-xl bg-[#151515] border border-[#2A2A2A] hover:border-[#B7F52A]/40"
          >
            <ArrowLeft className="w-4 h-4 text-[#B7F52A]" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/privacy')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B7F52A] hover:underline"
          >
            <span>View Privacy Policy</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Header Hero */}
        <div className="bg-[#151515] rounded-3xl p-6 sm:p-10 border border-[#2A2A2A] shadow-card space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Logo size="md" showTagline={false} />
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1C1C1C] border border-[#2A2A2A] text-xs font-bold text-[#B7F52A]">
              <ShieldCheck className="w-4 h-4" />
              <span>Effective Date: 25 December 2026</span>
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
            Clik2Go &ndash; Terms &amp; Conditions
          </h1>

          {/* IMPORTANT NOTICE */}
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-950/20 border border-amber-800/60 text-amber-200/90 text-xs sm:text-sm leading-relaxed flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="font-black text-amber-300 uppercase tracking-wide text-xs">
                Important Notice
              </p>
              <p className="text-amber-100/90">
                Clik2Go is currently developed and operated by an individual. Clik2Go does not represent that it has obtained any aggregator licence, transport authorisation, government approval or other permission unless such approval has actually been obtained.
              </p>
              <p className="text-amber-100/90">
                The platform and its services are intended to operate only to the extent permitted by applicable law and subject to any required permissions or approvals.
              </p>
              <p className="text-amber-100/90">
                Nothing in these Terms is intended to exclude or restrict any rights available to customers, drivers or other users under applicable law.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Sections */}
        <div className="bg-[#151515] rounded-3xl p-6 sm:p-10 border border-[#2A2A2A] shadow-card space-y-8 text-sm text-[#D4D4D8] leading-relaxed">

          {/* Section 1 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">1</span>
              <span>About Clik2Go</span>
            </h2>
            <p>
              Clik2Go is a digital platform intended to facilitate connections between customers and auto-rickshaw drivers for local ride bookings.
            </p>
            <p>
              The platform also provides a separate outstation trip enquiry facility through which customers can submit travel requests and receive a quotation.
            </p>
            <p>
              Clik2Go acts as a digital facilitator between customers and drivers. The actual transportation service is provided by the respective driver or service provider.
            </p>
            <div className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] space-y-1.5 text-xs text-[#B8B8B8]">
              <p><strong className="text-white">Legal Operator:</strong> PALLAM RITHEESH KUMAR</p>
              <p><strong className="text-white">Business Address:</strong> 7-3, D K VARI PALLI, GUTTAPALEM, KALIKIRI 517234</p>
              <p>
                <strong className="text-white">Website:</strong>{' '}
                <a href="https://clik2go.in" target="_blank" rel="noopener noreferrer" className="text-[#B7F52A] hover:underline">
                  https://clik2go.in
                </a>
              </p>
              <p>
                <strong className="text-white">Support Email:</strong>{' '}
                <a href="mailto:supportclik2go@gmail.com" className="text-[#B7F52A] hover:underline">
                  supportclik2go@gmail.com
                </a>
              </p>
            </div>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">2</span>
              <span>Service Area</span>
            </h2>
            <p>
              Clik2Go initially focuses on <strong className="text-white">Kalikiri, Annamayya District, Andhra Pradesh</strong>, and authorised surrounding routes.
            </p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Service availability depends on driver availability, route coverage and operational conditions.</li>
              <li>Outstation travel requests are handled separately through the outstation enquiry facility.</li>
              <li>Clik2Go does not guarantee that a driver will be available for every booking or route.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">3</span>
              <span>Fare Policy</span>
            </h2>
            <p>
              Local ride fares are determined in coordination with the local drivers&apos; committee.
            </p>
            <p>Clik2Go follows a transparent fare approach:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>No surge pricing.</li>
              <li>No arbitrary fare increases.</li>
              <li>No additional night charges or other arbitrary charges.</li>
            </ul>
            <p>
              Any agreed fare change must be communicated to the customer and accepted before the ride proceeds.
            </p>
            <p>
              Customers should confirm the fare with the driver before starting the journey if clarification is required.
            </p>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">4</span>
              <span>Booking Process and Ride Status</span>
            </h2>
            <p>Customers can submit a ride request through the Clik2Go platform.</p>
            <p>A booking may display the following statuses:</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                'Searching for Auto',
                'Driver Assigned',
                'Driver Arriving',
                'Ride Started',
                'Ride Completed',
                'Cancelled'
              ].map((status) => (
                <span
                  key={status}
                  className="px-3 py-1 rounded-full bg-[#1C1C1C] border border-[#2A2A2A] text-xs font-semibold text-white"
                >
                  {status}
                </span>
              ))}
            </div>
            <p>
              A booking request does not guarantee immediate driver assignment or a specific arrival time.
            </p>
            <p>
              Customers should verify the assigned driver&apos;s details before starting the ride.
            </p>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">5</span>
              <span>Cancellation Policy</span>
            </h2>
            <ul className="list-disc list-inside space-y-2 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>
                Customers may cancel a booking free of charge while its status is <strong className="text-white">Searching for Auto</strong>, before a driver has been assigned.
              </li>
              <li>
                After a driver is assigned, customers are requested to contact the driver or Clik2Go support if they need to cancel.
              </li>
              <li>
                Drivers may cancel bookings for genuine reasons, including emergencies, vehicle issues or other unavoidable circumstances.
              </li>
              <li>
                Clik2Go does not support arbitrary cancellation penalties. Any cancellation-related issue may be reported to customer support.
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-4">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">6</span>
              <span>Payment Terms</span>
            </h2>

            <div className="space-y-3">
              <div className="p-4 sm:p-5 rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white">A. Daily Local Rides</h3>
                <ul className="list-disc list-inside space-y-1.5 pl-1 text-xs sm:text-sm text-[#B8B8B8]">
                  <li>Customers pay the driver directly after the ride is completed.</li>
                  <li>Accepted payment methods are cash and UPI, subject to the driver&apos;s available payment options.</li>
                  <li>The payment option in the application becomes available after ride completion.</li>
                  <li>The driver is responsible for confirming the payment status in the application.</li>
                  <li>Opening a UPI application or initiating a payment does not, by itself, establish that payment was successful.</li>
                  <li>Customers should retain their payment confirmation or transaction reference where applicable.</li>
                </ul>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] space-y-2">
                <h3 className="text-sm sm:text-base font-bold text-white">B. Outstation Trips</h3>
                <p className="text-xs sm:text-sm text-[#B8B8B8]">
                  Outstation trips follow a separate request and quotation process:
                </p>
                <ol className="list-decimal list-inside space-y-1.5 pl-1 text-xs sm:text-sm text-[#B8B8B8]">
                  <li>The customer submits an outstation trip request.</li>
                  <li>The operator reviews the request and contacts the customer.</li>
                  <li>A quotation is shared with the customer.</li>
                  <li>The customer decides whether to accept the quotation.</li>
                  <li>Payment is made directly to the operator through the agreed UPI or bank transfer method.</li>
                  <li>After verifying receipt of payment, the operator manually updates the payment status to <strong className="text-white">Paid</strong>.</li>
                </ol>
                <p className="text-xs text-[#B8B8B8] pt-1">
                  An outstation request is not a confirmed trip until the quotation and required arrangements have been accepted.
                </p>
              </div>
            </div>
          </section>

          {/* Section 7 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">7</span>
              <span>Refunds and Payment Disputes</span>
            </h2>
            <p>
              Clik2Go aims to handle payment-related complaints fairly and in accordance with applicable law.
            </p>
            <p>Customers may contact support regarding:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Duplicate payments.</li>
              <li>Incorrect or excess charges.</li>
              <li>Failed transactions where money was debited.</li>
              <li>Payments made for services that were not provided.</li>
              <li>Other payment-related concerns recognised under applicable law.</li>
            </ul>
            <p>To help investigate a complaint, customers should provide:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Booking reference number.</li>
              <li>Payment transaction ID or UTR, where available.</li>
              <li>Payment date and amount.</li>
              <li>Relevant screenshots or transaction proof.</li>
              <li>A brief explanation of the issue.</li>
            </ul>
            <p>
              <strong className="text-white">Daily local rides:</strong> Since payment is made directly to the driver after completion, payment disputes may require verification with the driver who received the payment.
            </p>
            <p>
              <strong className="text-white">Outstation trips:</strong> Payments received directly by the operator will be reviewed by the operator. Where a refund is found to be eligible, it will be handled through the appropriate payment method and within applicable legal requirements.
            </p>
            <p>
              A completed journey is not automatically refundable merely because a customer changes their mind after receiving the service. However, this does not restrict any refund or other rights available under applicable consumer protection laws.
            </p>
            <p>
              Refund requests will be reviewed individually. Customers should contact support rather than assume that submitting a complaint automatically confirms a refund.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">8</span>
              <span>Driver Eligibility and Responsibilities</span>
            </h2>
            <p>
              Drivers using Clik2Go are responsible for ensuring that they meet all applicable legal and safety requirements.
            </p>
            <p>Depending on the applicable law and vehicle category, drivers must maintain valid documents, including:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Valid driving licence.</li>
              <li>Vehicle Registration Certificate (RC).</li>
              <li>Applicable permit or authorisation.</li>
              <li>Valid vehicle insurance.</li>
              <li>Fitness certificate, where required.</li>
              <li>Other legally required documents.</li>
            </ul>
            <p>Drivers are expected to:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Treat customers respectfully.</li>
              <li>Follow traffic rules and road safety requirements.</li>
              <li>Maintain their vehicle in a safe condition.</li>
              <li>Follow the agreed fare.</li>
              <li>Avoid requesting unauthorised additional charges.</li>
              <li>Update ride statuses accurately.</li>
              <li>Report genuine booking or safety issues.</li>
            </ul>
            <p>
              Clik2Go may restrict access to the platform where misuse, misleading information or serious complaints are identified, subject to applicable law.
            </p>
          </section>

          {/* Section 9 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">9</span>
              <span>Customer Responsibilities</span>
            </h2>
            <p>Customers using Clik2Go agree to:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Provide accurate booking and contact information.</li>
              <li>Enter correct pickup and destination details.</li>
              <li>Treat drivers respectfully.</li>
              <li>Follow reasonable safety instructions.</li>
              <li>Pay the agreed fare for completed services.</li>
              <li>Avoid false bookings, fraudulent payment claims or misuse of the platform.</li>
              <li>Verify driver and vehicle details before starting the ride.</li>
              <li>Report complaints or safety concerns through the available support channels.</li>
            </ul>
            <p>Customers must not use Clik2Go for unlawful activities.</p>
          </section>

          {/* Section 10 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">10</span>
              <span>Safety and Insurance</span>
            </h2>
            <p>Passenger and driver safety is important.</p>
            <p>
              Customers should verify the vehicle and driver details before boarding and use appropriate safety precautions during the journey.
            </p>
            <p>
              Drivers must follow applicable road safety rules and maintain legally required vehicle documents and insurance.
            </p>
            <p>
              Clik2Go does not make any false or blanket assurance that every ride is covered by a separate passenger insurance policy. Any specific insurance coverage must be independently verified and will be subject to the actual policy terms and applicable legal requirements.
            </p>
            <p>
              In an emergency, customers and drivers should contact the appropriate emergency services or authorities immediately. They may also inform Clik2Go support.
            </p>
          </section>

          {/* Section 11 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">11</span>
              <span>Prohibited Activities and Fair Enforcement</span>
            </h2>
            <p>Users must not:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Submit fake or misleading bookings.</li>
              <li>Provide false identity or vehicle information.</li>
              <li>Attempt fraudulent payments or refund claims.</li>
              <li>Harass, threaten or abuse other users.</li>
              <li>Misuse the platform for unlawful purposes.</li>
              <li>Interfere with the platform&apos;s security or normal operation.</li>
            </ul>
            <p>
              Clik2Go may investigate reported misuse and take reasonable action, including restricting or suspending access where justified and permitted by law.
            </p>
            <p>
              Users may contact support if they believe an action was taken incorrectly.
            </p>
          </section>

          {/* Section 12 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">12</span>
              <span>Complaints and Dispute Resolution</span>
            </h2>
            <p>
              Customers and drivers can report complaints, payment issues, safety concerns or platform-related problems through:
            </p>
            <div className="p-4 rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] flex flex-col sm:flex-row sm:items-center gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#B7F52A] flex-shrink-0" />
                <span>
                  <strong className="text-white">Email:</strong>{' '}
                  <a href="mailto:supportclik2go@gmail.com" className="text-[#B7F52A] hover:underline">
                    supportclik2go@gmail.com
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B7F52A] flex-shrink-0" />
                <span>
                  <strong className="text-white">Phone:</strong>{' '}
                  <a href="tel:8331084317" className="text-[#B7F52A] hover:underline">
                    8331084317
                  </a>
                </span>
              </div>
            </div>
            <p>
              Clik2Go aims to acknowledge complaints within 48 hours and resolve them within the applicable legal timelines.
            </p>
            <p>
              Where the Consumer Protection (E-Commerce) Rules, 2020 or other applicable rules require a specific grievance process or resolution timeline, those requirements will be followed.
            </p>
            <p>
              Users should include their booking reference and relevant supporting information when submitting a complaint.
            </p>
            <p>
              Nothing in this section prevents a user from approaching a competent consumer authority, court or other legally authorised forum.
            </p>
          </section>

          {/* Section 13 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">13</span>
              <span>Privacy and Personal Information</span>
            </h2>
            <p>
              Clik2Go may collect and process information necessary to provide and operate its platform, such as:
            </p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Name and contact details.</li>
              <li>Account and booking information.</li>
              <li>Pickup and destination information.</li>
              <li>Ride and payment status information.</li>
              <li>Information submitted through customer support.</li>
            </ul>
            <p>
              Personal information will be handled in accordance with the Clik2Go Privacy Policy and applicable data protection laws.
            </p>
            <p>
              Please read the Privacy Policy:{' '}
              <a
                href="/privacy"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/privacy');
                }}
                className="text-[#B7F52A] font-semibold hover:underline"
              >
                https://clik2go.in/privacy
              </a>
            </p>
            <p>Users should not share passwords, OTPs or sensitive account credentials with anyone.</p>
          </section>

          {/* Section 14 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">14</span>
              <span>Platform Availability and Limitations</span>
            </h2>
            <p>
              Clik2Go aims to keep the platform available but does not guarantee uninterrupted or error-free operation.
            </p>
            <p>Temporary interruptions may occur due to:</p>
            <ul className="list-disc list-inside space-y-1.5 pl-2 text-xs sm:text-sm text-[#B8B8B8]">
              <li>Internet or network issues.</li>
              <li>Server maintenance.</li>
              <li>Technical failures.</li>
              <li>Third-party service interruptions.</li>
              <li>Other circumstances beyond reasonable control.</li>
            </ul>
            <p>
              Clik2Go may update, maintain or temporarily restrict parts of the platform when necessary.
            </p>
            <p>Nothing in these Terms excludes liability that cannot legally be excluded.</p>
          </section>

          {/* Section 15 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">15</span>
              <span>Changes to These Terms</span>
            </h2>
            <p>
              Clik2Go may update these Terms &amp; Conditions when required due to changes in platform features, payment procedures, operational policies or applicable laws.
            </p>
            <p>Updated Terms will be published on the website with a revised effective date.</p>
            <p>Users are encouraged to review the Terms periodically.</p>
            <p>
              Continued use of the platform after an update will be subject to applicable law and the updated Terms.
            </p>
          </section>

          {/* Section 16 */}
          <section className="space-y-3">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">16</span>
              <span>Governing Law and Jurisdiction</span>
            </h2>
            <p>These Terms are governed by the laws of India.</p>
            <p>
              Subject to applicable consumer protection laws and the jurisdiction of legally competent forums, disputes relating to these Terms may be brought before the competent courts or authorities in Andhra Pradesh.
            </p>
            <p>Nothing in these Terms limits any statutory rights or remedies available to users.</p>
          </section>

          {/* Section 17 */}
          <section className="space-y-4 pt-4 border-t border-[#2A2A2A]">
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-[#1C1C1C] border border-[#2A2A2A] text-[#B7F52A] text-xs font-black flex items-center justify-center flex-shrink-0">17</span>
              <span>Contact and Grievance Officer Details</span>
            </h2>
            <p>
              For customer support, driver support, complaints and grievances, please contact:
            </p>
            <div className="p-5 rounded-2xl bg-[#1C1C1C] border border-[#2A2A2A] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#151515] border border-[#2A2A2A] flex items-center justify-center text-[#B7F52A] flex-shrink-0">
                  <UserCheck className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-bold text-[#B8B8B8]">Legal Operator</div>
                  <div className="font-bold text-white">PALLAM RITHEESH KUMAR</div>
                  <div className="text-[10px] uppercase font-bold text-[#B8B8B8] pt-2">Grievance Officer</div>
                  <div className="font-bold text-white">RITHEESH KUMAR</div>
                  <div className="text-xs text-[#B8B8B8]">OWNER &amp; GRIEVANCE OFFICER</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#151515] border border-[#2A2A2A] flex items-center justify-center text-[#B7F52A] flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-bold text-[#B8B8B8]">Business Address</div>
                  <div className="font-semibold text-white">7-3, D K VARI PALLI, GUTTAPALEM, KALIKIRI 517234</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#151515] border border-[#2A2A2A] flex items-center justify-center text-[#B7F52A] flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-bold text-[#B8B8B8]">Customer &amp; Driver Support / Grievance Email</div>
                  <a href="mailto:supportclik2go@gmail.com" className="font-bold text-[#B7F52A] hover:underline break-all">
                    supportclik2go@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#151515] border border-[#2A2A2A] flex items-center justify-center text-[#B7F52A] flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-1">
                  <div className="text-[10px] uppercase font-bold text-[#B8B8B8]">Contact Number</div>
                  <a href="tel:8331084317" className="font-bold text-[#B7F52A] hover:underline">
                    8331084317
                  </a>
                  <div className="flex items-center gap-1.5 pt-2 text-xs text-[#B8B8B8]">
                    <Globe className="w-3.5 h-3.5 text-[#B7F52A] flex-shrink-0" />
                    <a href="https://clik2go.in" target="_blank" rel="noopener noreferrer" className="text-[#B7F52A] hover:underline">
                      https://clik2go.in
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#B8B8B8]">
              Clik2Go aims to acknowledge grievances within 48 hours and address them within the applicable legal timelines.
            </p>
          </section>

          {/* FINAL NOTICE */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#1C1C1C] border border-[#B7F52A]/30 text-xs sm:text-sm leading-relaxed space-y-2">
            <p className="font-black text-[#B7F52A] uppercase tracking-wide text-xs">
              Final Notice
            </p>
            <p className="text-[#D4D4D8]">
              Clik2Go is currently developed and operated by an individual. Clik2Go does not claim to hold any aggregator licence, transport authorisation or government approval unless such approval has actually been obtained.
            </p>
            <p className="text-[#D4D4D8]">
              The platform and any services facilitated through it are subject to applicable laws, required permissions and approvals.
            </p>
            <p className="text-[#D4D4D8]">
              These Terms do not remove or limit any rights that customers, drivers or other users may have under applicable law.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
