/**
 * Privacy Policy Page (COPPA Compliant)
 */

'use client';

import { useRouter } from 'next/navigation';

export default function PrivacyPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="bg-white rounded-3xl p-8 shadow-lg mb-8">
          <h1 className="text-4xl font-bold font-display text-primary mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-600">
            <strong>Effective Date:</strong> February 7, 2026<br />
            <strong>Last Updated:</strong> February 7, 2026
          </p>
        </div>

        {/* COPPA Notice */}
        <div className="bg-blue-50 border-4 border-blue-200 rounded-2xl p-6 mb-8">
          <div className="flex gap-4">
            <span className="text-4xl">👶</span>
            <div>
              <h2 className="text-2xl font-bold text-primary mb-3">
                Children's Privacy - COPPA Compliance
              </h2>
              <p className="text-gray-700 mb-3">
                <strong>BrainSprout is committed to protecting children's privacy.</strong> We comply with the Children's Online Privacy Protection Act (COPPA) and do not knowingly collect any personal information from children under 13 years of age.
              </p>
              <p className="text-gray-700">
                Our platform is designed for children to use <strong>under parental supervision</strong>, and we require verified parental consent before collecting any information that could identify a child.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-3xl p-8 shadow-lg space-y-8">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>1.</span> Information We Collect
            </h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="font-bold text-lg mb-2">From Children (Local Storage Only)</h3>
                <p className="mb-2">
                  We do NOT collect or transmit any personal information from children. All game progress is stored locally on your device using browser local storage:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Game scores and progress</li>
                  <li>Stars earned</li>
                  <li>Games completed</li>
                  <li>Age group selection (3-5, 6-8, 9-12)</li>
                </ul>
                <p className="mt-2 font-semibold text-primary">
                  ✓ This data never leaves your device<br />
                  ✓ No account creation required<br />
                  ✓ No usernames or passwords<br />
                  ✓ No tracking across devices
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">From Parents/Guardians</h3>
                <p className="mb-2">
                  With verified parental consent, we may collect:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Parent/guardian email address (for newsletter subscription only)</li>
                  <li>Checkbox confirmation of parental status</li>
                </ul>
                <p className="mt-2 text-sm italic">
                  We verify that the person subscribing is an adult before collecting any email information.
                </p>
              </div>

              <div>
                <h3 className="font-bold text-lg mb-2">Technical Information (Anonymous)</h3>
                <p className="mb-2">
                  We may collect anonymous, non-identifying technical data to improve our service:
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Browser type and version</li>
                  <li>Device type (mobile, tablet, desktop)</li>
                  <li>Aggregated usage statistics (which games are most popular)</li>
                  <li>Error logs for technical troubleshooting</li>
                </ul>
                <p className="mt-2 font-semibold text-primary">
                  ✓ No IP addresses stored<br />
                  ✓ No cookies for tracking<br />
                  ✓ No user profiles or accounts
                </p>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>2.</span> How We Use Information
            </h2>
            <div className="space-y-3 text-gray-700">
              <p><strong>Local Game Data:</strong> Used only to display your child's progress and maintain game state on your device.</p>
              <p><strong>Parent Email:</strong> Used exclusively for sending our newsletter with educational tips and updates. You can unsubscribe at any time.</p>
              <p><strong>Technical Data:</strong> Used to improve game performance, fix bugs, and understand which content is most helpful.</p>
              <p className="text-primary font-semibold">
                We NEVER sell, rent, or share any information with third parties for marketing purposes.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>3.</span> Cookies and Tracking
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                <strong>We do NOT use tracking cookies.</strong> We only use essential cookies and local storage to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Remember game progress locally on your device</li>
                <li>Maintain basic functionality of the website</li>
                <li>Remember age group selection for appropriate game filtering</li>
              </ul>
              <p className="mt-3">
                <strong>Third-Party Analytics:</strong> We do not use third-party analytics services that track individual users. Any analytics we use are privacy-focused and aggregate data only.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>4.</span> Parental Rights Under COPPA
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>As a parent or legal guardian, you have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Review</strong> any personal information collected from your child (though we don't collect any)</li>
                <li><strong>Refuse</strong> to permit further collection of your child's information</li>
                <li><strong>Delete</strong> any information collected (simply clear your browser's local storage)</li>
                <li><strong>Control</strong> what information is collected through parental consent mechanisms</li>
              </ul>
              <p className="mt-3 font-semibold text-primary">
                Because we don't collect children's personal information, there's nothing to review or delete from our servers. All data stays on your device!
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>5.</span> Advertisements
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                We may display advertisements on our platform, but:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>No ads appear during gameplay</strong> - children can learn uninterrupted</li>
                <li><strong>No behavioral advertising</strong> - ads are not targeted based on user data</li>
                <li><strong>No third-party tracking</strong> - ad networks do not track children</li>
                <li><strong>Family-friendly content only</strong> - all ads are screened for appropriateness</li>
              </ul>
              <p className="mt-3">
                Ads may appear on parent-facing pages (like this privacy policy, blog articles, or category listing pages) but never interrupt the learning experience.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>6.</span> Data Security
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                While we don't collect personal information from children, we take security seriously:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Our website uses HTTPS encryption</li>
                <li>No user accounts mean no password vulnerabilities</li>
                <li>Local storage keeps data on your device, not our servers</li>
                <li>Regular security audits and updates</li>
              </ul>
            </div>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>7.</span> Third-Party Links
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                Our platform may contain links to educational resources or related content. <strong>We are not responsible for the privacy practices of third-party websites.</strong>
              </p>
              <p>
                We encourage parents to review the privacy policies of any external websites before allowing their children to access them.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>8.</span> Changes to This Policy
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                We may update this Privacy Policy from time to time. When we make changes:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>We will update the "Last Updated" date at the top</li>
                <li>Significant changes will be highlighted on our homepage</li>
                <li>If we begin collecting new types of information from children, we will obtain renewed parental consent</li>
              </ul>
            </div>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4 flex items-center gap-3">
              <span>9.</span> Contact Us
            </h2>
            <div className="space-y-3 text-gray-700">
              <p>
                If you have questions about our privacy practices or want to exercise your parental rights, please contact us:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p><strong>Email:</strong> privacy@brainsprout.com</p>
                <p><strong>Response Time:</strong> We aim to respond within 48 hours</p>
              </div>
              <p className="text-sm italic mt-4">
                You can also visit our <a href="/contact" className="text-primary hover:underline">Contact Us page</a> for additional ways to reach our team.
              </p>
            </div>
          </section>

          {/* FTC Information */}
          <section className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-primary mb-3">
              FTC COPPA Information
            </h2>
            <p className="text-gray-700 text-sm">
              For more information about COPPA and children's online privacy, please visit the Federal Trade Commission's website at{' '}
              <a
                href="https://www.ftc.gov/tips-advice/business-center/privacy-and-security/children%27s-privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                www.ftc.gov/privacy
              </a>
            </p>
          </section>
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <button
            onClick={() => router.push('/')}
            className="text-primary hover:underline"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
