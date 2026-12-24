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
  const [contactSubject, setContactSubject] = useState('News / Yojana / Scholarship Correction');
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
    const subject = `[Rajasthan Vacancy] ${contactSubject}`;
    const body = `Name: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\nInquiry Type: ${contactSubject}\n\nMessage:\n${contactMessage.trim()}`;
    const mailtoUrl = `mailto:support@rajasthanvacancy.online?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setContactSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <main className="w-full px-2 sm:px-3 py-4 sm:py-6">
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
                At <strong>Rajasthan Vacancy</strong>, accessible from <strong>https://rajasthanvacancy.online/</strong>, one of our main priorities is the privacy of our visitors. This Privacy Policy explains what information is collected and recorded by Rajasthan Vacancy, how we use it, and your rights regarding advertising cookies and personal data.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                1. Google AdSense, Cookies &amp; Third-Party Advertising
              </h2>
              <p>
                We use Google AdSense (Publisher ID: <code>pub-3176571184961509</code>, verified at{' '}
                <a
                  href="https://rajasthanvacancy.online/ads.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1E3A5F] font-medium hover:underline"
                >
                  rajasthanvacancy.online/ads.txt
                </a>
                ) to display advertisements on our website. Third-party vendors, including Google, use cookies, web beacons, and similar technologies to serve ads based on a user&apos;s prior visits to this website or other websites on the internet.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Google&apos;s use of advertising cookies (including the DoubleClick cookie) enables Google and its partners to serve personalized or non-personalized ads and measure ad effectiveness.
                </li>
                <li>
                  Learn how Google collects and processes data across partner sites:{' '}
                  <a
                    href="https://policies.google.com/technologies/partner-sites"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E3A5F] font-medium hover:underline"
                  >
                    How Google uses data when you use our partners&apos; sites or apps
                  </a>
                  .
                </li>
                <li>
                  You may opt out of personalized advertising at any time via{' '}
                  <a
                    href="https://www.google.com/settings/ads"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E3A5F] font-medium hover:underline"
                  >
                    Google Ads Settings
                  </a>
                  ,{' '}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E3A5F] font-medium hover:underline"
                  >
                    www.aboutads.info
                  </a>
                  , or{' '}
                  <a
                    href="https://optout.networkadvertising.org/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1E3A5F] font-medium hover:underline"
                  >
                    NAI Opt-Out
                  </a>
                  .
                </li>
              </ul>

              {/* Ad Personalization Control */}
              <div className="p-4 bg-[#FAF8F5] border border-[#E5E0D8] rounded-lg space-y-2.5">
                <p className="font-semibold text-[#1C1917]">
                  Your Ad Cookie Preference (Consent Control)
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
                2. Log Files, Analytics &amp; Local Storage
              </h2>
              <p>
                Rajasthan Vacancy follows standard procedure of using server log files and Google Tag Manager/Analytics to monitor traffic and site speed. Recorded technical data may include IP address, browser type, ISP, date/time stamp, and referring/exit pages. Browser <code>localStorage</code> is used solely to remember your cookie/ad preference and notification alert toggle — you can clear these settings anytime in your browser settings.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                3. GDPR, CCPA/CPRA &amp; India DPDP Act 2023 Rights
              </h2>
              <p>
                Under the EU/UK GDPR, California CCPA/CPRA, and India&apos;s Digital Personal Data Protection (DPDP) Act 2023, visitors have the right to know what data is processed, request access, correction, or deletion of personal information, withdraw consent for personalized advertising, and opt out of data sharing. <strong>Rajasthan Vacancy never sells your personal data.</strong>
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                4. Third-Party Privacy Policies
              </h2>
              <p>
                Rajasthan Vacancy&apos;s Privacy Policy does not apply to other advertisers or external government websites linked from our articles. Please consult the respective privacy policies of third-party ad servers or portals for detailed practices and opt-out instructions.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                5. Children&apos;s Information (COPPA Compliance)
              </h2>
              <p>
                Rajasthan Vacancy does not knowingly collect any Personal Identifiable Information from children under the age of 13. If you believe your child provided personal information through our portal, contact <strong>support@rajasthanvacancy.online</strong> immediately so we can promptly remove it.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                6. Consent &amp; Policy Updates
              </h2>
              <p>
                By using our website, you consent to this Privacy Policy and agree to its terms. Any updates to advertising partners or privacy practices will be posted clearly on this page.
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
                <strong>Rajasthan Vacancy</strong> (rajasthanvacancy.online) is an independent informational portal and is <strong>not affiliated with, endorsed by, or an official website of the Government of Rajasthan, Government of India, RPSC, RSSB (RSMSSB), DTE, or any government department</strong>.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                1. Accuracy &amp; Scope of Information
              </h2>
              <p>
                All news articles, government welfare schemes (सरकारी योजना), admission updates, and scholarship guides published on this website are compiled from public official circulars and government portals for quick reader reference. While our editorial desk strives for complete accuracy, official deadlines, eligibility rules, or orders may change without prior notice.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                2. Mandatory Official Verification
              </h2>
              <p>
                Readers are strictly advised to verify all dates, eligibility conditions, required documents, and application fees on the respective official government portals (such as <code>rpsc.rajasthan.gov.in</code>, <code>rssb.rajasthan.gov.in</code>, <code>sso.rajasthan.gov.in</code>, <code>rajkisan.rajasthan.gov.in</code>, and <code>dte.rajasthan.gov.in</code>) before applying.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                3. Google AdSense &amp; Third-Party Advertisements
              </h2>
              <p>
                This website displays advertisements served by Google AdSense and third-party ad networks. Advertisements are clearly labeled as &ldquo;Advertisement&rdquo; and are automated by Google; their appearance does not imply endorsement, recommendation, or verification by Rajasthan Vacancy.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                4. Fraud &amp; No-Fee Warning
              </h2>
              <p>
                Rajasthan Vacancy never charges visitors money or asks for OTPs, bank details, or application fees to access articles or apply for schemes. Never pay any individual claiming to represent Rajasthan Vacancy or promising guaranteed selection or scheme approval.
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
                By accessing <strong>Rajasthan Vacancy</strong> (rajasthanvacancy.online), you agree to comply with and be bound by the following Terms and Conditions of use. If you do not agree with any part of these terms, please discontinue use of the site.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                1. Acceptable Use &amp; AdSense Invalid Traffic Policy
              </h2>
              <p>
                You agree to use this portal strictly for lawful, personal, and educational reference purposes. You must not use automated bots, scrapers, auto-refresh scripts, or denial-of-service tools against this portal. In strict compliance with Google AdSense policies, artificial clicks, incentivized clicking, or any attempt to generate invalid ad impressions or clicks is prohibited.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                2. Advertising &amp; Third-Party Links
              </h2>
              <p>
                Our site may display Google AdSense advertisements and outbound links to official government websites. Interactions with advertisers or third-party portals are solely between you and those third parties.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                3. Intellectual Property
              </h2>
              <p>
                The original editorial summaries, structured guides, translations, and layout design on Rajasthan Vacancy are protected under applicable copyright laws. Official government PDFs, orders, and logos remain the property of their respective authorities.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                4. Limitation of Liability &amp; Governing Law
              </h2>
              <p>
                Rajasthan Vacancy shall not be held liable for any direct, indirect, or incidental loss arising from missed application deadlines, revised official rules, or technical outages on external portals. These terms are governed by the laws of India, with jurisdiction in Jaipur, Rajasthan. We reserve the right to update these Terms at any time.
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
                <strong>Rajasthan Vacancy</strong> (rajasthanvacancy.online) is an independent Hindi and English public-information portal helping students, farmers, and citizens across Rajasthan access clear, timely updates about news, government welfare schemes, and scholarships.
              </p>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                What We Publish
              </h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Latest News:</strong> Timely Rajasthan education, exam guidelines, results, admissions (VMOU, ITI), and government order updates.</li>
                <li><strong>सरकारी योजना (Sarkari Yojana):</strong> Step-by-step Hindi guides covering eligibility, subsidy/benefit amounts, required documents, and official application portals for schemes such as Yuva Sambal, Lado Protsahan, Palanhar, Kalibai Scooty, and Diggi/Pipeline Subsidy.</li>
                <li><strong>छात्रवृत्ति (Scholarships):</strong> Detailed guides for Rajasthan Uttar Matric (SJED), CM Higher Education, NMMS, and Devnarayan Scooty &amp; Scholarship schemes.</li>
              </ul>

              <h2 className="font-display text-lg font-bold text-[#1C1917] pt-2">
                Editorial Standards &amp; Corrections Policy
              </h2>
              <p>
                Every article is written in original, easy-to-understand language with key dates, eligibility tables, FAQs, and direct outbound links back to primary official government websites. If you spot any inaccuracy or updated official circular, write to <strong>support@rajasthanvacancy.online</strong> and our editorial desk will review and update the article promptly.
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
                    <a
                      href="mailto:support@rajasthanvacancy.online"
                      className="text-[#1E3A5F] hover:underline font-medium"
                    >
                      support@rajasthanvacancy.online
                    </a>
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
                    <p className="font-semibold text-[#14532D]">Email Draft Ready</p>
                    <p className="text-xs sm:text-sm text-[#166534] mt-0.5">
                      Your email app should open with your message addressed to{' '}
                      <a href="mailto:support@rajasthanvacancy.online" className="font-semibold underline">
                        support@rajasthanvacancy.online
                      </a>
                      . If it did not open automatically, please email us directly. We review requests within 24–48 business hours.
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
                      <option>News / Yojana / Scholarship Correction</option>
                      <option>Privacy / Cookie / GDPR / DPDP Request</option>
                      <option>DMCA / Copyright Removal</option>
                      <option>Advertising / General Feedback</option>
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
