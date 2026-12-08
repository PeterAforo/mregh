import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for MRE Construction — the rules and guidelines governing use of our website and services.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] pb-28 pt-40 lg:pt-48">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <div className="mb-16 border-b border-black/10 pb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-brand-red" />
            <span className="text-[13px] font-semibold uppercase tracking-[0.3em] text-brand-red">Legal</span>
          </div>
          <h1 className="mb-5 font-display text-[clamp(2.75rem,6vw,5rem)] font-semibold !leading-[1] tracking-[-0.04em] !text-[#0A0A0A]">
            Terms of <span className="accent-serif text-brand-red">Service</span>
          </h1>
          <p className="text-[15px] text-[#777]">Last updated: January 1, 2025</p>
        </div>

        <div className="max-w-none space-y-12 text-[17px] leading-[1.8] text-[#4a4a4a]">

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">1. Acceptance of Terms</h2>
            <p>By accessing and using the MRE Construction website (www.mregh.com), you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our website.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">2. Use of Website</h2>
            <p>You agree to use this website only for lawful purposes and in a manner that does not infringe the rights of others. You must not:</p>
            <ul className="list-disc list-inside space-y-1 text-[#4a4a4a] mt-2">
              <li>Use the site in any way that violates applicable laws or regulations</li>
              <li>Transmit unsolicited or unauthorised advertising material</li>
              <li>Attempt to gain unauthorised access to any part of the website</li>
              <li>Reproduce or distribute any content without prior written permission</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">3. Intellectual Property</h2>
            <p>All content on this website — including text, images, logos, graphics, and design — is the property of MRE Construction and is protected by applicable copyright and intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written consent.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">4. Service Enquiries</h2>
            <p>Information provided on this website is for general informational purposes only. Submitting an enquiry through our contact form does not constitute a binding contract. All project agreements are formalised through separate written contracts signed by both parties.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">5. Disclaimer of Warranties</h2>
            <p>This website is provided "as is" without any representations or warranties, express or implied. MRE Construction makes no representations or warranties regarding the accuracy, completeness, or suitability of the information on this site.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">6. Limitation of Liability</h2>
            <p>To the fullest extent permitted by law, MRE Construction shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website or reliance on any information provided herein.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">7. Third-Party Links</h2>
            <p>Our website may contain links to third-party websites. These links are provided for your convenience only. MRE Construction has no control over the content of those sites and accepts no responsibility for them or for any loss or damage that may arise from your use of them.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">8. Changes to Terms</h2>
            <p>MRE Construction reserves the right to modify these Terms of Service at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after any changes constitutes your acceptance of the new terms.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">9. Governing Law</h2>
            <p>These terms are governed by and construed in accordance with the laws of the Republic of Ghana. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Ghana.</p>
          </section>

          <section>
            <h2 className="mb-4 font-display text-2xl font-semibold tracking-[-0.02em] !text-[#111]">10. Contact Us</h2>
            <p>For any questions about these Terms of Service, please contact us:</p>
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
