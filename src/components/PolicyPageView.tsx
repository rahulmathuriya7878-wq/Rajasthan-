import { FormEvent, useState } from 'react';
import { ArrowLeft, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { POLICY_NAV_ITEMS, PolicyPageId } from '../types/policy';

interface PolicyPageViewProps {
  pageId: PolicyPageId;
  onSelectPage: (pageId: PolicyPageId) => void;
  onBack: () => void;
}

const AD_PREF_KEY = 'rajasthan_vacancy_ad_consent_v1';

export function PolicyPageView({
  pageId,
  onSelectPage,
  onBack,
}: PolicyPageViewProps) {
  const [adPreference, setAdPreference] = useState<'personalized' | 'non-personalized'>(() => {
    try {
      const saved = localStorage.getItem(AD_PREF_KEY);
      if (saved === 'non-personalized') return 'non-personalized';
    } catch {
      // Ignore storage error
    }
    return 'personalized';
  });

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('Vacancy Correction / Update');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const handlePreferenceChange = (pref: 'personalized' | 'non-personalized') => {
    setAdPreference(pref);
    try {
      localStorage.setItem(AD_PREF_KEY, pref);
    } catch {
      // Ignore storage error
    }
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;
    setContactSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <main className="max-w-[1320px] mx-auto px-2.5 sm:px-4 py-5 sm:py-7">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-[#1C1917] bg-white hover:bg-[#FAF8F5] border border-[#D6D0C4] rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Portal</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Policy Navigation Rail */}
        <aside className="lg:col-span-3 bg-white border border-[#E5E0D8] rounded-md overflow-hidden">
          <div className="bg-[#1C1917] text-white px-4 py-3">
            <h2 className="font-display text-sm font-bold">
              Compliance &amp; Legal Pages
            </h2>
          </div>
          <nav aria-label="Policy pages" className="divide-y divide-[#EFECE6]">
            {POLICY_NAV_ITEMS.map((item) => {
              const active = item.id === pageId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPage(item.id)}
                  className={`w-full text-left px-4 py-3 text-sm transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EFF6FF] text-[#1E3A8A] font-semibold'
                      : 'text-[#44403C] hover:bg-[#FAF8F5] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Policy Content Area */}
        <article className="lg:col-span-9 bg-white border border-[#D6D0C4] rounded-lg p-6 sm:p-8 text-sm sm:text-[15px] text-[#44403C] leading-relaxed">
          {pageId === 'privacy-policy' && (
            <div className="space-y-5 max-w-prose">
              <div className="pb-4 border-b border-[#EFECE6]">
                <p className="text-xs font-medium text-[#1565C0]">Last Updated: December 2026</p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
                  Privacy Policy
                </h1>
              </div>

              <p>
                At <strong>Rajasthan Vacancy</strong>, accessible from this portal, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that are collected and recorded by Rajasthan Vacancy and how we use it.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                1. Google DoubleClick DART Cookie &amp; AdSense
              </h2>
              <p>
                Google is a third-party vendor on our site. It uses cookies, known as DART cookies, to serve ads to our site visitors based upon their visit to this portal and other websites on the internet.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s prior visits to this website or other websites.
                </li>
                <li>
                  Google&apos;s use of advertising cookies enables it and its partners to serve ads to our users based on their visit to our site and/or other sites on the Internet.
                </li>
                <li>
                  Users may opt out of personalized advertising by visiting{' '}
                  <a
                    href="https://www.google.com/settings/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E3A5F] font-medium hover:underline"
                  >
                    Google Ads Settings
                  </a>{' '}
                  or by visiting{' '}
                  <a
                    href="https://www.aboutads.info"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E3A5F] font-medium hover:underline"
                  >
                    www.aboutads.info
                  </a>
                  .
                </li>
              </ul>

              {/* Ad Personalization Control */}
              <div className="p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg space-y-2.5">
                <p className="font-semibold text-[#1C1917]">
                  Your Ad Cookie Preference (GDPR / CCPA Consent)
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handlePreferenceChange('personalized')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md border cursor-pointer transition-colors ${
                      adPreference === 'personalized'
                        ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                        : 'bg-white text-[#44403C] border-[#D6D0C4] hover:bg-[#EFECE6]'
                    }`}
                  >
                    Personalized Ads Allowed
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePreferenceChange('non-personalized')}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md border cursor-pointer transition-colors ${
                      adPreference === 'non-personalized'
                        ? 'bg-[#0D47A1] text-white border-[#0D47A1]'
                        : 'bg-white text-[#44403C] border-[#D6D0C4] hover:bg-[#EFECE6]'
                    }`}
                  >
                    Non-Personalized Ads Only
                  </button>
                </div>
                <p className="text-xs text-[#57534E]">
                  Current setting: <strong>{adPreference === 'personalized' ? 'Personalized Ads' : 'Non-Personalized Ads Only'}</strong>
                </p>
              </div>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                2. Log Files &amp; Analytics
              </h2>
              <p>
                Rajasthan Vacancy follows a standard procedure of using log files. Information collected includes internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable and are used solely to analyze trends and administer the site.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                3. GDPR &amp; CCPA Data Protection Rights
              </h2>
              <p>
                Under GDPR and CCPA regulations, users have the right to request access to personal data, request correction or erasure of data, restrict or object to processing, and opt out of the sale or sharing of personal data. We do not sell personal user data.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                4. Children&apos;s Information (COPPA Compliance)
              </h2>
              <p>
                Rajasthan Vacancy does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you believe your child provided such information on our website, please contact us immediately via our Contact Us page so we can promptly remove it.
              </p>
            </div>
          )}

          {pageId === 'disclaimer' && (
            <div className="space-y-5 max-w-prose">
              <div className="pb-4 border-b border-[#EFECE6]">
                <p className="text-xs font-medium text-[#1565C0]">Official Notice Disclaimer</p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
                  Disclaimer
                </h1>
              </div>

              <p>
                <strong>Rajasthan Vacancy</strong> is an independent informational portal and is <strong>not affiliated with, endorsed by, or an official website of the Government of Rajasthan, RPSC, RSSB (RSMSSB), Rajasthan Police, or Rajasthan High Court</strong>.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                1. Accuracy of Information
              </h2>
              <p>
                All recruitment notifications, admit card dates, result summaries, answer keys, application fees, and syllabus outlines published on this website are compiled from public official employment newspapers and respective recruitment board portals for quick student reference. While we strive for complete accuracy, errors or last-minute board corrigendums may occur.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                2. Mandatory Official Verification
              </h2>
              <p>
                Candidates are strictly advised to verify all dates, category-wise vacancies, age relaxation rules, and fee structures on the respective official government portals (such as <code>rpsc.rajasthan.gov.in</code>, <code>rssb.rajasthan.gov.in</code>, <code>sso.rajasthan.gov.in</code>, and <code>hcraj.nic.in</code>) before submitting any online application or fee.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                3. External Links &amp; Third-Party Advertisements
              </h2>
              <p>
                Our portal includes outbound links to official government portals and may display Google AdSense advertisements. Rajasthan Vacancy has no control over the content, uptime, or privacy practices of external third-party websites.
              </p>
            </div>
          )}

          {pageId === 'terms' && (
            <div className="space-y-5 max-w-prose">
              <div className="pb-4 border-b border-[#EFECE6]">
                <p className="text-xs font-medium text-[#1565C0]">User Agreement</p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
                  Terms &amp; Conditions
                </h1>
              </div>

              <p>
                By accessing <strong>Rajasthan Vacancy</strong>, you agree to comply with and be bound by the following Terms and Conditions of use.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                1. Acceptable Use
              </h2>
              <p>
                You agree to use this portal strictly for lawful, personal, and educational career-reference purposes. You must not use automated bots, scrapers, or denial-of-service scripts against our portal or attempt to generate invalid clicks on any advertisement.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                2. Intellectual Property
              </h2>
              <p>
                The editorial summaries, structured vacancy tables, layout design, and original guides on Rajasthan Vacancy are protected under applicable copyright laws. Official government PDFs and logos remain the property of their respective boards.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                3. Limitation of Liability
              </h2>
              <p>
                Rajasthan Vacancy shall not be held liable for any direct, indirect, or incidental loss arising from missed application deadlines, examination schedule changes, or technical outages on external recruitment portals.
              </p>
            </div>
          )}

          {pageId === 'about-us' && (
            <div className="space-y-5 max-w-prose">
              <div className="pb-4 border-b border-[#EFECE6]">
                <p className="text-xs font-medium text-[#1565C0]">Publisher Overview</p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
                  About Rajasthan Vacancy
                </h1>
              </div>

              <p>
                <strong>Rajasthan Vacancy</strong> is a dedicated career &amp; examination editorial portal built to help aspirants across all districts of Rajasthan stay updated on state and central government recruitments in a clear, fast-loading editorial blog format.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                What We Publish
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Latest Jobs:</strong> Detailed breakdowns for RPSC RAS, RSSB Patwari, VDO, Rajasthan Police Constable &amp; SI, High Court LDC, and Teachers.</li>
                <li><strong>Admit Cards &amp; Exam Cities:</strong> Direct instructions and links for hall tickets across REET, Pashu Parichar, CET, and RRB Ajmer.</li>
                <li><strong>Results &amp; Answer Keys:</strong> Official merit lists, cut-off scores, and objection windows.</li>
                <li><strong>Syllabus &amp; Admissions:</strong> Updated 50-district GK patterns, BSTC, PTET, and state scholarship portals.</li>
              </ul>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                Editorial Verification Standard
              </h2>
              <p>
                Every vacancy listing includes advertisement numbers, category-wise fee tables, exact age cutoffs, and direct links back to primary government notifications so students never fall prey to misleading rumors.
              </p>
            </div>
          )}

          {pageId === 'contact-us' && (
            <div className="space-y-6 max-w-prose">
              <div className="pb-4 border-b border-[#EFECE6]">
                <p className="text-xs font-medium text-[#1565C0]">Publisher Support &amp; Corrections</p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
                  Contact Us
                </h1>
              </div>

              <p>
                For notification corrections, DMCA notices, privacy inquiries, or feedback regarding Rajasthan Vacancy listings, reach out using the details or form below.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#1565C0] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C1917]">Editorial &amp; Compliance Email</p>
                    <p className="text-[#57534E]">support@rajasthanvacancy.online</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1E3A5F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#1C1917]">Editorial Desk</p>
                    <p className="text-[#57534E]">Jaipur, Rajasthan (302001)</p>
                  </div>
                </div>
              </div>

              {contactSubmitted ? (
                <div className="p-4 bg-[#F0FDF4] border border-[#BBF7D0] rounded-lg flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#14532D] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#14532D]">Message Recorded</p>
                    <p className="text-xs sm:text-sm text-[#166534] mt-0.5">
                      Thank you for contacting Rajasthan Vacancy. Our editorial desk reviews correction and compliance requests within 24–48 business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setContactSubmitted(false)}
                      className="mt-2 text-xs font-semibold text-[#14532D] underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-[#1C1917] mb-1">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Your name"
                        className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#D6D0C4] rounded-lg focus:outline-none focus:border-[#1565C0]"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1C1917] mb-1">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#D6D0C4] rounded-lg focus:outline-none focus:border-[#1565C0]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#1C1917] mb-1">
                      Inquiry Type
                    </label>
                    <select
                      id="contact-subject"
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full h-10 px-3 text-sm bg-[#F8F7F4] border border-[#D6D0C4] rounded-lg focus:outline-none focus:border-[#1565C0]"
                    >
                      <option>Vacancy Correction / Update</option>
                      <option>Privacy / GDPR / Cookie Request</option>
                      <option>DMCA / Copyright Removal</option>
                      <option>General Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#1C1917] mb-1">
                      Message
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Describe the recruitment notice, link, or policy inquiry..."
                      className="w-full p-3 text-sm bg-[#F8F7F4] border border-[#D6D0C4] rounded-lg focus:outline-none focus:border-[#1565C0]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0D47A1] rounded-lg transition-colors cursor-pointer"
                  >
                    Submit Message
                  </button>
                </form>
              )}
            </div>
          )}

          {pageId === 'dmca' && (
            <div className="space-y-5 max-w-prose">
              <div className="pb-4 border-b border-[#EFECE6]">
                <p className="text-xs font-medium text-[#1565C0]">Copyright Compliance</p>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] mt-1">
                  DMCA &amp; Copyright Policy
                </h1>
              </div>

              <p>
                Rajasthan Vacancy respects the intellectual property rights of others and complies with the Digital Millennium Copyright Act (DMCA) and Indian Copyright Act.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                Public Recruitment Notices vs. Original Content
              </h2>
              <p>
                Official government circulars, exam calendars, and public job advertisements are referenced strictly for public informational purposes with direct attribution and outbound links to the respective government authorities. We do not host pirated books, paid test series, or unauthorized copyrighted media.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                Filing a Takedown Notice
              </h2>
              <p>
                If you believe any content on this portal infringes your copyright, please contact <strong>support@rajasthanvacancy.online</strong> with the exact page URL, proof of ownership, and contact details. Valid takedown requests are processed within 48 hours.
              </p>
            </div>
          )}
        </article>
      </div>
    </main>
  );
}
