import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for MRE Construction — how we collect, use, and protect your personal information.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-28 pt-40 lg:pt-48">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="mb-16 border-b border-black/10 pb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-brand-red" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.3em] text-brand-red">Legal</span>
          </div>
          <h1 className="mb-5 font-display text-[clamp(2.75rem,6vw,5rem)] font-semibold !leading-[1] tracking-[-0.04em] !text-[#0A0A0A]">
            Privacy <span className="accent-serif text-brand-red">Policy</span>
          </h1>
          <p className="text-[15px] text-[#777]">Last updated: January 1, 2025</p>
        </div>

        <div className="max-w-none space-y-12 text-[17px] leading-[1.8] text-[#4a4a4a]">

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">1. Information We Collect</h2>
            <p>When you contact us through our website, we collect the following information:</p>
            <ul className="list-disc list-inside space-y-1 text-[#4a4a4a] mt-2">
              <li>Your name and email address</li>
              <li>Phone number (if provided)</li>
              <li>Message content and subject</li>
              <li>Technical data such as IP address and browser type</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-1 text-[#4a4a4a] mt-2">
              <li>Respond to your enquiries and service requests</li>
              <li>Send project updates and relevant communications</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">3. Data Sharing</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share data with trusted service providers who assist us in operating our website, provided they agree to keep your information confidential.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">4. Data Security</h2>
            <p>We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">5. Cookies</h2>
            <p>Our website may use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect certain functionality of the site.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">6. Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc list-inside space-y-1 text-[#4a4a4a] mt-2">
              <li>Access the personal data we hold about you</li>
              <li>Request correction or deletion of your data</li>
              <li>Withdraw consent to data processing at any time</li>
              <li>Lodge a complaint with a data protection authority</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">7. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact us:</p>
            <div className="mt-3 p-4 bg-white border border-slate-200 rounded-xl text-[#4a4a4a] space-y-1">
              <p><span className="text-[#111] font-semibold">MRE Construction</span></p>
              <p>D75 Salamanda Close, Comm 18, Accra, Ghana</p>
              <p>Email: <a href="mailto:info@mregh.com" className="text-brand-red hover:underline">info@mregh.com</a></p>
              <p>Tel: +233 502 210 601</p>
            </div>
          </section>
        </div>

        <div className="mt-16 border-t border-black/10 pt-8">
          <Link href="/" className="text-[15px] font-semibold text-brand-red hover:underline">← Back to home</Link>
        </div>
      </div>
    </div>
  );
}
