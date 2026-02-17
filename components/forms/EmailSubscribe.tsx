/**
 * Email Subscribe Form Component
 * COPPA-compliant email subscription form
 */

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

interface EmailSubscribeProps {
  variant?: 'compact' | 'full';
  title?: string;
  description?: string;
}

export function EmailSubscribe({
  variant = 'full',
  title = 'Stay Updated!',
  description = 'Get educational tips, new game alerts, and parenting resources delivered to your inbox.',
}: EmailSubscribeProps) {
  const [email, setEmail] = useState('');
  const [isParent, setIsParent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isParent) {
      setStatus('error');
      setMessage('Please confirm you are a parent or guardian.');
      return;
    }

    setStatus('loading');

    // Simulate API call - replace with actual newsletter service integration
    setTimeout(() => {
      setStatus('success');
      setMessage('Thank you for subscribing! Check your email to confirm.');
      setEmail('');
      setIsParent(false);
    }, 1000);
  };

  if (variant === 'compact') {
    return (
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <h3 className="text-lg font-bold font-display mb-2">{title}</h3>
            <p className="text-sm text-gray-600 mb-3">{description}</p>
          </div>

          <div className="flex gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="parent@email.com"
              required
              className="flex-1 px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none"
            />
            <Button
              type="submit"
              variant="primary"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe'}
            </Button>
          </div>

          <label className="flex items-center gap-2 text-xs text-gray-600">
            <input
              type="checkbox"
              checked={isParent}
              onChange={(e) => setIsParent(e.target.checked)}
              required
              className="rounded"
            />
            I am a parent or legal guardian (required by COPPA)
          </label>

          {status === 'success' && (
            <div className="text-sm text-success font-semibold">{message}</div>
          )}
          {status === 'error' && (
            <div className="text-sm text-error font-semibold">{message}</div>
          )}
        </form>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-primary/20">
      <div className="text-center mb-6">
        <span className="text-4xl mb-3 block">📧</span>
        <h2 className="text-3xl font-bold font-display mb-2">{title}</h2>
        <p className="text-gray-600">{description}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
        <div>
          <label htmlFor="email" className="block text-sm font-semibold mb-2">
            Parent/Guardian Email*
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="parent@email.com"
            required
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none"
          />
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={isParent}
              onChange={(e) => setIsParent(e.target.checked)}
              required
              className="mt-1 rounded"
            />
            <span className="text-sm text-gray-700">
              I confirm that I am the parent or legal guardian providing consent
              for this subscription. We comply with COPPA regulations and do not
              collect information from children under 13.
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
          {status === 'loading' ? 'Subscribing...' : 'Subscribe to Newsletter'}
        </Button>

        {status === 'success' && (
          <div className="p-4 bg-success/10 border-2 border-success rounded-lg text-success font-semibold text-center">
            {message}
          </div>
        )}
        {status === 'error' && (
          <div className="p-4 bg-error/10 border-2 border-error rounded-lg text-error font-semibold text-center">
            {message}
          </div>
        )}

        <p className="text-xs text-gray-500 text-center">
          You can unsubscribe at any time. We respect your privacy and will never
          share your information.
        </p>
      </form>
    </div>
  );
}
