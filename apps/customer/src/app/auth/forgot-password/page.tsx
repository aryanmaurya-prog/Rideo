'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { API_URL } from '../../../lib/api';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [securityCode, setSecurityCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, securityCode, newPassword }),
      });

      const data = (await response.json()) as { message?: string | string[] };
      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Unable to reset password.',
        );
      }

      setSuccess('Password updated successfully.');
      window.setTimeout(() => router.push('/auth'), 1200);
    } catch (requestError: unknown) {
      setError(
        requestError instanceof TypeError
          ? 'Could not connect to the API. Please try again later.'
          : requestError instanceof Error
            ? requestError.message
            : 'Unable to reset password.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container auth-wrap">
      <section className="auth-card">
        <Link className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">↗</span>rideo
        </Link>
        <h1>Reset your password</h1>
        <p>Enter your email and the security code you chose when you signed up.</p>
        {error && <p className="notice" role="alert">{error}</p>}
        {success && <p className="notice notice-success" role="status">{success}</p>}
        <form className="form-stack" onSubmit={handleSubmit}>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <label htmlFor="securityCode">Security Code</label>
          <input
            id="securityCode"
            name="securityCode"
            type="password"
            autoComplete="off"
            required
            value={securityCode}
            onChange={(event) => setSecurityCode(event.target.value)}
          />
          <label htmlFor="newPassword">New password</label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            minLength={6}
            required
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
          />
          <button className="button" type="submit" disabled={loading}>
            {loading ? 'Updating password...' : 'Reset password'}
          </button>
        </form>
        <p style={{ marginTop: 18 }}>
          <Link className="text-link" href="/auth">Back to sign in</Link>
        </p>
      </section>
    </main>
  );
}
