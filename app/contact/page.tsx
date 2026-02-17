/**
 * Contact Us Page
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { EmailSubscribe } from '@/components/forms/EmailSubscribe';

export default function ContactPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    isParent: false,
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.isParent) {
      setStatus('error');
      setStatusMessage('Please confirm you are a parent or guardian.');
      return;
    }

    setStatus('loading');

    // Simulate API call - replace with actual contact form service
    setTimeout(() => {
      setStatus('success');
      setStatusMessage('Thank you for contacting us! We\'ll respond within 24-48 hours.');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        isParent: false,
      });
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-6xl mb-4 block">📬</span>
          <h1 className="text-5xl font-bold font-display text-primary mb-4">
            Contact Us
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have questions, feedback, or need support? We'd love to hear from you!
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <h2 className="text-2xl font-bold font-display text-primary mb-6">
              Send Us a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Your Name*
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email Address*
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none"
                  placeholder="parent@email.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                  Subject*
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none"
                >
                  <option value="">Select a subject...</option>
                  <option value="technical">Technical Support</option>
                  <option value="feedback">Feedback or Suggestions</option>
                  <option value="bug">Report a Bug</option>
                  <option value="content">Content Request</option>
                  <option value="privacy">Privacy Concerns</option>
                  <option value="partnership">Partnership Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message*
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none resize-none"
                  placeholder="Tell us more about your question or feedback..."
                />
              </div>

              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="isParent"
                    checked={formData.isParent}
                    onChange={handleChange}
                    required
                    className="mt-1 rounded"
                  />
                  <span className="text-sm text-gray-700">
                    I confirm that I am a parent or legal guardian. (Required by COPPA)
                  </span>
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="large"
                fullWidth
                disabled={status === 'loading'}
              >
                {status === 'loading' ? 'Sending...' : 'Send Message'}
              </Button>

              {status === 'success' && (
                <div className="p-4 bg-success/10 border-2 border-success rounded-lg text-success font-semibold text-center">
                  {statusMessage}
                </div>
              )}
              {status === 'error' && (
                <div className="p-4 bg-error/10 border-2 border-error rounded-lg text-error font-semibold text-center">
                  {statusMessage}
                </div>
              )}
            </form>
          </div>

          {/* Contact Information & FAQ */}
          <div className="space-y-6">
            {/* Quick Contact Info */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h2 className="text-2xl font-bold font-display text-primary mb-6">
                Quick Contact
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <span className="text-3xl">✉️</span>
                  <div>
                    <h3 className="font-bold mb-1">Email</h3>
                    <a
                      href="mailto:support@brainsprout.com"
                      className="text-primary hover:underline"
                    >
                      support@brainsprout.com
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                      Response time: 24-48 hours
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-3xl">🔒</span>
                  <div>
                    <h3 className="font-bold mb-1">Privacy Concerns</h3>
                    <a
                      href="mailto:privacy@brainsprout.com"
                      className="text-primary hover:underline"
                    >
                      privacy@brainsprout.com
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                      For COPPA-related questions
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="text-3xl">💼</span>
                  <div>
                    <h3 className="font-bold mb-1">Business Inquiries</h3>
                    <a
                      href="mailto:business@brainsprout.com"
                      className="text-primary hover:underline"
                    >
                      business@brainsprout.com
                    </a>
                    <p className="text-sm text-gray-600 mt-1">
                      Partnerships & collaborations
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Common Questions */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8">
              <h2 className="text-2xl font-bold font-display text-primary mb-6">
                Common Questions
              </h2>
              <div className="space-y-4">
                <details className="group">
                  <summary className="font-bold cursor-pointer hover:text-primary flex justify-between items-center">
                    How do I reset my child's progress?
                    <span className="group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2 pl-4">
                    Game progress is stored locally in your browser. Simply clear your browser's local storage or use incognito/private mode to start fresh.
                  </p>
                </details>

                <details className="group">
                  <summary className="font-bold cursor-pointer hover:text-primary flex justify-between items-center">
                    Is there a mobile app?
                    <span className="group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2 pl-4">
                    Currently, BrainSprout is a web-based platform that works great on mobile browsers, tablets, and desktops. A dedicated app is in development!
                  </p>
                </details>

                <details className="group">
                  <summary className="font-bold cursor-pointer hover:text-primary flex justify-between items-center">
                    Can I suggest new games or topics?
                    <span className="group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2 pl-4">
                    Absolutely! We love hearing from parents and children. Use the contact form above with subject "Content Request" to share your ideas.
                  </p>
                </details>

                <details className="group">
                  <summary className="font-bold cursor-pointer hover:text-primary flex justify-between items-center">
                    How do I report inappropriate content?
                    <span className="group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2 pl-4">
                    We take content safety seriously. Email us immediately at privacy@brainsprout.com with details about the concern.
                  </p>
                </details>

                <details className="group">
                  <summary className="font-bold cursor-pointer hover:text-primary flex justify-between items-center">
                    Do you offer school or group licenses?
                    <span className="group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <p className="text-sm text-gray-600 mt-2 pl-4">
                    Yes! Contact business@brainsprout.com for information about educational institution licensing and bulk access.
                  </p>
                </details>
              </div>
            </div>

            {/* Social Links (Placeholder) */}
            <div className="bg-white rounded-3xl p-8 shadow-lg text-center">
              <h2 className="text-xl font-bold font-display text-primary mb-4">
                Follow Our Journey
              </h2>
              <p className="text-gray-600 mb-4 text-sm">
                Stay connected for updates, educational tips, and new game announcements!
              </p>
              <div className="flex justify-center gap-4">
                <button className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors text-xl">
                  📘
                </button>
                <button className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors text-xl">
                  🐦
                </button>
                <button className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors text-xl">
                  📷
                </button>
                <button className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors text-xl">
                  🎬
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscribe */}
        <div className="mt-12 max-w-2xl mx-auto">
          <EmailSubscribe
            variant="compact"
            title="Stay in Touch!"
            description="Subscribe to our newsletter for educational tips and game updates."
          />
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
