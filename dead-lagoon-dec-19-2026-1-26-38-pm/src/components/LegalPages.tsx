import { FormEvent, ReactNode, useEffect, useState } from 'react';

export type LegalRoute = 'privacy-policy' | 'terms-of-service' | 'account-deletion' | 'support';

interface LegalLayoutProps {
  route: LegalRoute;
  children: ReactNode;
}

const routeTitles: Record<LegalRoute, string> = {
  'privacy-policy': 'Privacy Policy',
  'terms-of-service': 'Terms of Service',
  'account-deletion': 'Account Deletion',
  support: 'Support',
};

function LegalLayout({ route, children }: LegalLayoutProps) {
  return (
    <main className="pt-24 pb-16 min-h-screen">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <a
          href="#top"
          className="inline-flex items-center text-sm text-[#38BDF8] hover:text-[#7DD3FC] mb-8"
        >
          ← Back to DEAD LAGOON
        </a>
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
          Dead Lagoon
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#F0F7FC] mb-8">
          {routeTitles[route]}
        </h1>
        {children}
      </div>
    </main>
  );
}

export function PrivacyPolicyPage() {
  return (
    <LegalLayout route="privacy-policy">
      <article className="space-y-6 text-sm sm:text-base leading-relaxed text-[#C2D8EB]">
        <p className="text-amber-300 border-l-2 border-amber-300 pl-4">
          Draft status: this policy must be reviewed against the final Android build and deployed
          service before release.
        </p>
        <p>
          This Privacy Policy describes the website and the limited information represented in the
          inspected Dead Lagoon project. It does not certify the behavior of an APK or backend that
          has not been independently verified.
        </p>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#F0F7FC]">Information in the game</h2>
          <p>
            The reviewed implementation indicates a Unity Player ID, internal account identifier,
            player-chosen display name, match records, account progression and admission tickets may
            be processed. Unity Authentication is used for identity; the website does not receive or
            store Unity access tokens.
          </p>
          <p>
            The website account-deletion page, when enabled, sends the account
            email and one-time code to the Progression API over HTTPS. The page keeps these values
            only in memory. A status token needed to resume a pending deletion is stored in
            sessionStorage for the current browser tab and removed when the backend reports a
            terminal status. GitHub Pages may process ordinary visitor or hosting logs under
            GitHub's own privacy terms.
          </p>
          <p>
            The Unity game can request and verify email ownership while the player is signed in.
            The backend stores a keyed hash of a verified email, not the email address, in its
            account-email mapping. The backend has an SMTP delivery implementation, but real email
            delivery and production configuration have not been verified.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#F0F7FC]">Account deletion</h2>
          <p>
            The website asks the API to send a deletion code to an email already verified in the
            signed-in game, then submits that email and code to the API. The API may report that
            deletion is pending and return a status token; the site checks that status until the API
            reports completion or failure. The website does not receive a Unity access token. A
            completed status means the backend reports deletion of Dead Lagoon account data; this
            website does not delete or verify deletion of a separate Unity Authentication account.
          </p>
          <p>
            Email ownership verification is implemented in the game/backend source, not on the
            website: the player requests and verifies an email code from a signed-in game session.
            The website can request a separate deletion code only for an email already verified for
            an account. SMTP delivery and the complete workflow have not been verified with a real
            email service.
          </p>
          <p>
            Deletion can be blocked while an account has an active match. Shared match records may
            be preserved, and a one-way identity hash may be retained to prevent the deleted Unity
            identity from recreating a profile.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#F0F7FC]">Contact</h2>
          <p>
            Privacy and support requests: <a className="text-[#38BDF8] hover:underline" href="mailto:deadlagoon999@gmail.com">deadlagoon999@gmail.com</a>.
          </p>
        </section>
        <p>Effective date: 23 December 2026</p>
      </article>
    </LegalLayout>
  );
}

export function TermsPage() {
  return (
    <LegalLayout route="terms-of-service">
      <article className="space-y-6 text-sm sm:text-base leading-relaxed text-[#C2D8EB]">
        <p className="text-amber-300 border-l-2 border-amber-300 pl-4">
          Draft status: legal review and final release behavior confirmation are still required.
        </p>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#F0F7FC]">Use of the game</h2>
          <p>
            Dead Lagoon is a multiplayer tactical submarine game. You must use accounts that belong
            to you, choose an appropriate display name, and not attempt unauthorized access or
            interference with the service or other players.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#F0F7FC]">Accounts and deletion</h2>
          <p>
            Uninstalling the game or leaving the website does not delete server-side account or match
            data. Email ownership must first be verified from a signed-in game session. The website
            can then request a separate short-lived deletion code and submit the verified email and
            code to the backend. Deletion may finish immediately or remain pending while the website
            checks its status. The website does not receive Unity or Google access tokens.
          </p>
          <p>
            The email-based website deletion flow is implemented in local source but is not enabled
            for production. The source includes SMTP delivery support; real delivery and the full
            end-to-end workflow have not been verified. A completed backend status covers Dead
            Lagoon backend data and does not confirm deletion of a linked Unity Authentication
            account or local data on the player's device.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#F0F7FC]">Purchases and progression</h2>
          <p>
            No real-money purchase or paid virtual item flow is confirmed in the inspected website.
            The website does not sell ships or process payments.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-[#F0F7FC]">Contact</h2>
          <p>
            <a className="text-[#38BDF8] hover:underline" href="mailto:deadlagoon999@gmail.com">deadlagoon999@gmail.com</a>
          </p>
        </section>
        <p>Effective date: 23 December 2026</p>
      </article>
    </LegalLayout>
  );
}

interface ApiResponse {
  error?: string;
  status?: string;
  statusToken?: string;
}

interface PendingDeletion {
  statusToken: string;
  startedAt: number;
}

type DeletionPhase =
  | 'request'
  | 'code'
  | 'pending'
  | 'completed'
  | 'failed'
  | 'status-unavailable'
  | 'verification-uncertain';

type ApiCallResult =
  | { kind: 'response'; status: number; body: ApiResponse }
  | { kind: 'timeout' | 'network' };

const pendingDeletionStorageKey = 'dead-lagoon-deletion-status-v1';
const statusPollIntervalMs = 4000;
const maxAutomaticPollingMs = 5 * 60 * 1000;

function getSecureApiOrigin(value: string | undefined): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);
    if (
      url.protocol !== 'https:' ||
      url.username ||
      url.password ||
      url.pathname !== '/' ||
      url.search ||
      url.hash
    ) {
      return null;
    }
    return url.origin;
  } catch {
    return null;
  }
}

function readPendingDeletion(): {
  pending: PendingDeletion | null;
  warning: string | null;
} {
  try {
    const stored = sessionStorage.getItem(pendingDeletionStorageKey);
    if (!stored) return { pending: null, warning: null };

    const parsed: unknown = JSON.parse(stored);
    if (
      typeof parsed === 'object' &&
      parsed !== null &&
      'statusToken' in parsed &&
      'startedAt' in parsed &&
      typeof parsed.statusToken === 'string' &&
      parsed.statusToken.length > 0 &&
      typeof parsed.startedAt === 'number' &&
      Number.isFinite(parsed.startedAt)
    ) {
      return {
        pending: { statusToken: parsed.statusToken, startedAt: parsed.startedAt },
        warning: null,
      };
    }

    sessionStorage.removeItem(pendingDeletionStorageKey);
    return {
      pending: null,
      warning: 'A saved status check could not be restored. Request support if you already confirmed deletion.',
    };
  } catch {
    return {
      pending: null,
      warning: 'This browser could not restore a saved deletion status check. Contact support if deletion may be pending.',
    };
  }
}

function savePendingDeletion(pending: PendingDeletion): boolean {
  try {
    sessionStorage.setItem(pendingDeletionStorageKey, JSON.stringify(pending));
    return true;
  } catch {
    return false;
  }
}

function clearPendingDeletion(): boolean {
  try {
    sessionStorage.removeItem(pendingDeletionStorageKey);
    return true;
  } catch {
    return false;
  }
}

async function postDeletionRequest(
  apiOrigin: string,
  path: string,
  payload: { email?: string; code?: string; statusToken?: string },
  timeoutMs = 15000,
): Promise<ApiCallResult> {
  const url = `${apiOrigin}${path}`;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    let body: ApiResponse = {};
    try {
      body = await response.json();
    } catch (error) {
      if (!(error instanceof SyntaxError) && !(error instanceof TypeError)) throw error;
    }
    return { kind: 'response', status: response.status, body };
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return { kind: 'timeout' };
    }
    return { kind: 'network' };
  } finally {
    window.clearTimeout(timeout);
  }
}

export function AccountDeletionPage() {
  const [restored] = useState(readPendingDeletion);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [phase, setPhase] = useState<DeletionPhase>(
    restored.pending ? 'pending' : 'request',
  );
  const [pending, setPending] = useState<PendingDeletion | null>(restored.pending);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ kind: 'info' | 'success' | 'error'; message: string } | null>(
    restored.pending
      ? {
          kind: 'info',
          message: 'A pending deletion was restored from this tab. The site will check its status automatically.',
        }
      : null,
  );

  const apiOrigin = getSecureApiOrigin(import.meta.env.VITE_PROGRESSION_API_ORIGIN?.trim());
  const flowEnabled = import.meta.env.VITE_ACCOUNT_DELETION_ENABLED === 'true' && Boolean(apiOrigin);

  useEffect(() => {
    if (!pending) return undefined;
    if (!apiOrigin) {
      setPhase('status-unavailable');
      setResult({
        kind: 'error',
        message:
          'The secure API origin is unavailable in this build. Deletion is not confirmed; contact support before retrying.',
      });
      return undefined;
    }

    let cancelled = false;
    let timer: number | undefined;

    const stopWithTerminalStatus = (
      nextPhase: 'completed' | 'failed' | 'status-unavailable',
      message: string,
    ) => {
      const cleared = clearPendingDeletion();
      setPending(null);
      setPhase(nextPhase);
      setResult({
        kind: nextPhase === 'completed' ? 'success' : 'error',
        message: cleared
          ? message
          : `${message} This browser could not clear the saved status token; close this tab and contact support.`,
      });
    };

    const scheduleNextCheck = () => {
      if (!cancelled) {
        timer = window.setTimeout(() => void pollStatus(), statusPollIntervalMs);
      }
    };

    const pollStatus = async () => {
      const elapsed = Date.now() - pending.startedAt;
      const remaining = maxAutomaticPollingMs - elapsed;
      if (remaining <= 0) {
        setPhase('status-unavailable');
        setResult({
          kind: 'error',
          message:
            'Automatic status checks stopped after five minutes. Deletion is not confirmed. You can resume checks in this tab or contact support.',
        });
        return;
      }

      const response = await postDeletionRequest(
        apiOrigin,
        '/v1/account-deletion/status',
        { statusToken: pending.statusToken },
        Math.min(15000, remaining),
      );
      if (cancelled) return;

      if (response.kind !== 'response') {
        setResult({
          kind: 'error',
          message:
            'The status check timed out or the network is unavailable. Deletion is not confirmed; the site will retry the status check.',
        });
        scheduleNextCheck();
        return;
      }

      if (response.status === 404) {
        stopWithTerminalStatus(
          'status-unavailable',
          'Deletion status is unavailable or the status token has expired. This page cannot confirm whether deletion completed; contact support.',
        );
        return;
      }

      if (response.status < 300 && response.body.status === 'completed') {
        stopWithTerminalStatus(
          'completed',
          'The backend reports that Dead Lagoon account data was deleted. This website cannot confirm deletion of a linked Unity Authentication account or local data on your device.',
        );
        return;
      }

      if (response.status < 300 && response.body.status === 'failed') {
        stopWithTerminalStatus(
          'failed',
          'The backend reports that deletion did not complete. Account data remains saved. Contact support for help.',
        );
        return;
      }

      if (response.status < 300 && response.body.status === 'pending') {
        setPhase('pending');
        setResult({
          kind: 'info',
          message: 'Deletion is still pending. The site will check again automatically.',
        });
      } else {
        setResult({
          kind: 'error',
          message:
            'The status service returned an unexpected response. Deletion is not confirmed; the site will retry the status check.',
        });
      }
      scheduleNextCheck();
    };

    timer = window.setTimeout(() => void pollStatus(), statusPollIntervalMs);
    return () => {
      cancelled = true;
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, [apiOrigin, pending]);

  const requestDeletionCode = async (event: FormEvent) => {
    event.preventDefault();
    setResult(null);
    if (!flowEnabled || !apiOrigin) {
      setResult({ kind: 'error', message: 'This page is not configured for secure account deletion.' });
      return;
    }

    setBusy(true);
    const response = await postDeletionRequest(
      apiOrigin,
      '/v1/account-deletion/email/request',
      { email: email.trim() },
    );
    setBusy(false);

    if (response.kind !== 'response') {
      setResult({
        kind: 'error',
        message:
          'The request timed out or the network is unavailable. No account information is shown; check your connection before trying again.',
      });
      return;
    }

    if (response.status === 202 &&
        response.body.status === 'if_the_email_is_verified_a_code_was_sent') {
      setPhase('code');
      setResult({
        kind: 'info',
        message:
          'If this email is verified for a Dead Lagoon account, a deletion code may be sent. Check your inbox and enter the six-digit code if it arrives. This neutral response does not confirm whether the email is registered or whether delivery succeeded.',
      });
      return;
    }

    if (response.status === 429) {
      setResult({ kind: 'error', message: 'Too many requests. Wait before trying again.' });
    } else if (response.status === 404) {
      setResult({ kind: 'error', message: 'Deletion requests are not enabled for this website origin.' });
    } else {
      setResult({
        kind: 'error',
        message: 'The request could not be completed. No account information is shown; try again later.',
      });
    }
  };

  const confirmDeletion = async (event: FormEvent) => {
    event.preventDefault();
    setResult(null);
    if (!/^[0-9]{6}$/.test(code)) {
      setResult({ kind: 'error', message: 'Enter the six-digit code sent to your email.' });
      return;
    }
    if (!flowEnabled || !apiOrigin) {
      setResult({ kind: 'error', message: 'This page is not configured for secure account deletion.' });
      return;
    }

    setBusy(true);
    const response = await postDeletionRequest(
      apiOrigin,
      '/v1/account-deletion/email/verify',
      { email: email.trim(), code },
    );
    setBusy(false);

    if (response.kind !== 'response') {
      setCode('');
      setPhase('verification-uncertain');
      setResult({
        kind: 'error',
        message:
          'The verification request timed out or the network is unavailable. Deletion is not confirmed and may still be processing. Do not submit another deletion request; contact support before retrying.',
      });
      return;
    }

    if (response.status === 200 && response.body.status === 'completed') {
      setPhase('completed');
      setEmail('');
      setCode('');
      setResult({
        kind: 'success',
        message:
          'The backend reports that Dead Lagoon account data was deleted. This website cannot confirm deletion of a linked Unity Authentication account or local data on your device.',
      });
    } else if (
      response.status === 202 &&
      response.body.status === 'pending' &&
      typeof response.body.statusToken === 'string' &&
      response.body.statusToken.length > 0
    ) {
      const nextPending = { statusToken: response.body.statusToken, startedAt: Date.now() };
      const saved = savePendingDeletion(nextPending);
      setPending(nextPending);
      setPhase('pending');
      setCode('');
      setResult({
        kind: 'info',
        message: saved
          ? 'Deletion is pending. This page will check the status every few seconds for up to five minutes. The status token is kept only in this browser tab so checking can resume after a reload.'
          : 'Deletion is pending. This page will check the status every few seconds for up to five minutes, but this browser could not save the token for recovery after a reload.',
      });
    } else if (response.status === 202 && response.body.status === 'pending') {
      setCode('');
      setPhase('verification-uncertain');
      setResult({
        kind: 'error',
        message:
          'The backend reports that deletion is pending but did not return a usable status token. Deletion is not confirmed; contact support and do not submit another deletion request.',
      });
    } else if (response.status === 400) {
      setResult({
        kind: 'error',
        message: 'This code is invalid, expired, or does not match the email. Request another code if needed.',
      });
    } else if (response.status === 409) {
      setResult({
        kind: 'error',
        message: 'Deletion is blocked while the account has an active match, room, or unprocessed match result. Try again later.',
      });
    } else if (response.status === 429) {
      setResult({ kind: 'error', message: 'Too many attempts. Wait before trying again.' });
    } else if (response.status === 404) {
      setResult({ kind: 'error', message: 'Deletion is not enabled for this website origin.' });
    } else {
      setResult({
        kind: 'error',
        message: 'Deletion could not be confirmed. Contact support before trying again.',
      });
    }
  };

  const resumeStatusChecks = () => {
    if (!pending) return;
    const resumed = { ...pending, startedAt: Date.now() };
    const saved = savePendingDeletion(resumed);
    setPending(resumed);
    setPhase('pending');
    setResult({
      kind: 'info',
      message: saved
        ? 'Status checks resumed. Deletion is not confirmed until the backend reports completed.'
        : 'Status checks resumed for this page, but this browser could not save the token for recovery after a reload.',
    });
  };

  const retryRequestForm = () => {
    setPending(null);
    setPhase('request');
    setCode('');
    setEmail('');
    setResult(null);
  };

  return (
    <LegalLayout route="account-deletion">
      <div className="mb-6 border border-amber-300/30 bg-amber-300/5 p-5 text-sm leading-relaxed text-amber-100">
        <strong className="block text-amber-300 mb-1">
          {flowEnabled ? 'Secure account-deletion flow is enabled for this build' : 'Account deletion is not enabled for this build.'}
        </strong>
        Verify your email address in Dead Lagoon while signed in before using this page. The backend
        sends a separate six-digit deletion code to that verified address. Real email delivery and
        the complete end-to-end flow must be tested before production use.
      </div>

      <div className="border border-white/12 bg-[#151B23] p-5 sm:p-7 max-w-xl">
        {phase === 'request' ? (
          <form onSubmit={requestDeletionCode} className="space-y-5">
            <div>
              <label htmlFor="deletion-email" className="block text-sm font-semibold text-[#F0F7FC] mb-2">
                Email verified in the game
              </label>
              <input
                id="deletion-email"
                type="email"
                autoComplete="email"
                maxLength={254}
                required
                disabled={!flowEnabled || busy}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full min-h-[48px] px-4 bg-[#0E1217] border border-white/20 text-[#F0F7FC] outline-none focus:border-[#38BDF8] disabled:opacity-60"
              />
            </div>
            <button
              type="submit"
              disabled={!flowEnabled || busy}
              className="w-full min-h-[48px] px-5 text-xs font-bold tracking-[0.12em] uppercase bg-[#38BDF8] text-[#07111A] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {busy ? 'Requesting...' : 'Request deletion code'}
            </button>
          </form>
        ) : phase === 'code' ? (
          <form onSubmit={confirmDeletion} className="space-y-5">
            <div>
              <label htmlFor="deletion-code" className="block text-sm font-semibold text-[#F0F7FC] mb-2">
                Six-digit deletion code
              </label>
              <input
                id="deletion-code"
                type="text"
                inputMode="numeric"
                required
                maxLength={6}
                pattern="[0-9]{6}"
                autoComplete="one-time-code"
                spellCheck={false}
                disabled={!flowEnabled || busy}
                value={code}
                onChange={(event) => setCode(event.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
                className="w-full min-h-[48px] px-4 bg-[#0E1217] border border-white/20 text-[#F0F7FC] outline-none focus:border-[#38BDF8]"
              />
            </div>
            <button
              type="submit"
              disabled={busy || !flowEnabled}
              className="w-full min-h-[48px] px-5 text-xs font-bold tracking-[0.12em] uppercase bg-[#38BDF8] text-[#07111A] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {busy ? 'Confirming deletion...' : 'Confirm account deletion'}
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => {
                setPhase('request');
                setCode('');
                setResult(null);
              }}
              className="text-sm text-[#8A9CB0] hover:text-[#38BDF8] disabled:opacity-50"
            >
              Request another code
            </button>
          </form>
        ) : (
          <div className="space-y-4 text-sm text-[#C2D8EB]">
            {phase === 'pending' && <h2 className="text-lg font-semibold text-[#F0F7FC]">Deletion pending</h2>}
            {phase === 'completed' && <h2 className="text-lg font-semibold text-[#F0F7FC]">Deletion completed</h2>}
            {phase === 'failed' && <h2 className="text-lg font-semibold text-[#F0F7FC]">Deletion failed</h2>}
            {phase === 'status-unavailable' && (
              <h2 className="text-lg font-semibold text-[#F0F7FC]">Status unavailable</h2>
            )}
            {phase === 'verification-uncertain' && (
              <h2 className="text-lg font-semibold text-[#F0F7FC]">Network error</h2>
            )}
            {phase === 'status-unavailable' && pending && (
              <button
                type="button"
                onClick={resumeStatusChecks}
                className="min-h-[44px] px-4 font-semibold text-[#07111A] bg-[#38BDF8]"
              >
                Resume status checks
              </button>
            )}
            {(phase === 'completed' || phase === 'failed' || (phase === 'status-unavailable' && !pending)) && (
              <button
                type="button"
                onClick={retryRequestForm}
                className="min-h-[44px] px-4 font-semibold text-[#07111A] bg-[#38BDF8]"
              >
                Return to start
              </button>
            )}
            {phase === 'verification-uncertain' && (
              <a
                href="mailto:deadlagoon999@gmail.com"
                className="inline-flex min-h-[44px] items-center text-[#38BDF8] hover:underline"
              >
                Contact support before retrying
              </a>
            )}
          </div>
        )}

        {(result || restored.warning) && (
          <div
            role="status"
            className={`mt-5 border-l-2 pl-4 text-sm ${
              result?.kind === 'success'
                ? 'border-[#38BDF8] text-[#C2D8EB]'
                : result?.kind === 'info'
                  ? 'border-amber-300 text-amber-100'
                  : 'border-rose-400 text-rose-200'
            }`}
          >
            {result?.message ?? restored.warning}
          </div>
        )}
      </div>

      <p className="mt-6 text-sm text-[#8A9CB0]">
        Never enter a password, Unity access token, or Google authorization code here. This website
        sends the email, one-time code, and any deletion status token only to the configured
        Progression API. Status tokens are not placed in URLs and are never written to localStorage
        or application logs. For help,{' '}
        <a className="text-[#38BDF8] hover:underline" href="mailto:deadlagoon999@gmail.com">
          contact support
        </a>.
      </p>
    </LegalLayout>
  );
}

export function SupportPage() {
  return (
    <LegalLayout route="support">
      <div className="border border-white/12 bg-[#151B23] p-6 text-sm sm:text-base text-[#C2D8EB] leading-relaxed">
        <p className="mb-4">
          For privacy, account, deletion, or game-support requests, contact:
        </p>
        <a
          href="mailto:deadlagoon999@gmail.com"
          className="text-lg font-semibold text-[#38BDF8] hover:text-[#7DD3FC]"
        >
          deadlagoon999@gmail.com
        </a>
      </div>
    </LegalLayout>
  );
}
