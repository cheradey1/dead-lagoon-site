import { useCallback, useEffect, useRef, useState } from 'react';

interface LeaderboardItem {
  rank: number;
  playerId: string;
  displayName: string;
  wins: number;
  losses: number;
  completedMatches: number;
  winRate: number;
}

interface LeaderboardResponse {
  items: LeaderboardItem[];
  page: number;
  pageSize: number;
  totalPlayers: number;
  totalPages: number;
}

type LoadState =
  | { kind: 'loading' }
  | { kind: 'success'; data: LeaderboardResponse }
  | { kind: 'empty'; data: LeaderboardResponse }
  | { kind: 'error'; message: string };

const PAGE_SIZE = 50;
const REFRESH_INTERVAL_MS = 60_000;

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

function isLeaderboardResponse(value: unknown): value is LeaderboardResponse {
  if (!value || typeof value !== 'object') return false;
  const response = value as Partial<LeaderboardResponse>;
  if (!Array.isArray(response.items)) return false;
  if (
    typeof response.page !== 'number' ||
    typeof response.pageSize !== 'number' ||
    typeof response.totalPlayers !== 'number' ||
    typeof response.totalPages !== 'number'
  ) {
    return false;
  }

  return response.items.every((item) => {
    if (!item || typeof item !== 'object') return false;
    const row = item as Partial<LeaderboardItem>;
    return (
      typeof row.rank === 'number' &&
      typeof row.playerId === 'string' &&
      typeof row.displayName === 'string' &&
      typeof row.wins === 'number' &&
      typeof row.losses === 'number' &&
      typeof row.completedMatches === 'number' &&
      typeof row.winRate === 'number'
    );
  });
}

export function LeaderboardPage() {
  const [page, setPage] = useState(1);
  const [loadState, setLoadState] = useState<LoadState>({ kind: 'loading' });
  const abortRef = useRef<AbortController | null>(null);
  const apiOrigin = getSecureApiOrigin(import.meta.env.VITE_PROGRESSION_API_ORIGIN?.trim());

  const loadLeaderboard = useCallback(async () => {
    if (!apiOrigin) {
      setLoadState({
        kind: 'error',
        message: 'Secure leaderboard API origin is not configured.',
      });
      return;
    }

    if (abortRef.current) return;

    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15_000);

    setLoadState({ kind: 'loading' });

    try {
      const url = new URL('/v1/leaderboard', apiOrigin);
      url.searchParams.set('page', String(page));
      url.searchParams.set('pageSize', String(PAGE_SIZE));

      const response = await fetch(url.toString(), {
        method: 'GET',
        mode: 'cors',
        credentials: 'omit',
        cache: 'no-store',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });

      let body: unknown = null;
      try {
        body = await response.json();
      } catch {
        body = null;
      }

      if (response.status === 429) {
        setLoadState({
          kind: 'error',
          message: 'The leaderboard is temporarily rate limited. Wait briefly and retry.',
        });
        return;
      }

      if (response.status === 404) {
        setLoadState({
          kind: 'error',
          message: 'The global leaderboard is temporarily unavailable. Please try again later.',
        });
        return;
      }

      if (response.status >= 500) {
        setLoadState({
          kind: 'error',
          message: 'The leaderboard server is unavailable. Try again shortly.',
        });
        return;
      }

      if (!response.ok) {
        setLoadState({
          kind: 'error',
          message: 'The leaderboard could not be loaded. Try again shortly.',
        });
        return;
      }

      if (!isLeaderboardResponse(body)) {
        setLoadState({
          kind: 'error',
          message: 'The leaderboard returned an invalid response.',
        });
        return;
      }

      if (body.totalPlayers === 0 || body.items.length === 0) {
        setLoadState({ kind: 'empty', data: body });
        return;
      }

      setLoadState({ kind: 'success', data: body });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        setLoadState({
          kind: 'error',
          message: 'The leaderboard request timed out. Check your connection and retry.',
        });
      } else {
        setLoadState({
          kind: 'error',
          message: 'The leaderboard is unavailable because the network or server could not be reached.',
        });
      }
    } finally {
      window.clearTimeout(timeout);
      if (abortRef.current === controller) abortRef.current = null;
    }
  }, [apiOrigin, page]);

  useEffect(() => {
    void loadLeaderboard();
  }, [loadLeaderboard]);

  useEffect(() => {
    if (window.location.hash !== '#leaderboard') return undefined;

    const interval = window.setInterval(() => {
      void loadLeaderboard();
    }, REFRESH_INTERVAL_MS);

    return () => window.clearInterval(interval);
  }, [loadLeaderboard]);

  const data = loadState.kind === 'success' || loadState.kind === 'empty'
    ? loadState.data
    : null;

  const changePage = (nextPage: number) => {
    if (nextPage < 1) return;
    if (data && nextPage > data.totalPages) return;
    setPage(nextPage);
  };

  return (
    <main className="pt-24 pb-16 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex items-center text-sm text-[#38BDF8] hover:text-[#7DD3FC] mb-8"
        >
          ← Back to DEAD LAGOON
        </a>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
              Dead Lagoon
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#F0F7FC] [text-wrap:balance]">
              Global Leaderboard
            </h1>
          </div>
          {data && (
            <p className="text-sm text-[#8A9CB0]">
              {data.totalPlayers.toLocaleString('en-US')} ranked players
            </p>
          )}
        </div>

        {loadState.kind === 'loading' && (
          <div
            role="status"
            className="min-h-[260px] border border-white/12 bg-[#151B23] flex items-center justify-center"
          >
            <p className="text-sm font-semibold tracking-[0.12em] uppercase text-[#C2D8EB]">
              Loading leaderboard…
            </p>
          </div>
        )}

        {loadState.kind === 'error' && (
          <div
            role="alert"
            className="border border-rose-400/35 bg-[#151B23] p-6 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-300 mb-2">
              Leaderboard unavailable
            </p>
            <p className="text-sm sm:text-base text-[#C2D8EB] mb-5">{loadState.message}</p>
            <button
              type="button"
              onClick={() => void loadLeaderboard()}
              className="min-h-[44px] px-5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase text-[#07111A] bg-[#38BDF8] hover:bg-[#7DD3FC] cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {loadState.kind === 'empty' && (
          <div className="min-h-[260px] border border-white/12 bg-[#151B23] flex items-center justify-center px-5 text-center">
            <div>
              <p className="font-display text-2xl font-bold uppercase text-[#EEF3F8] mb-2">
                Empty Leaderboard
              </p>
              <p className="text-sm text-[#8A9CB0]">No ranked players are available yet.</p>
            </div>
          </div>
        )}

        {loadState.kind === 'success' && (
          <>
            <div className="hidden md:block overflow-x-auto border border-white/12 bg-[#151B23]">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/12 bg-[#0E1217] text-[11px] uppercase tracking-[0.12em] text-[#8A9CB0]">
                    <th className="w-20 py-4 px-5">Position</th>
                    <th className="py-4 px-5">Player</th>
                    <th className="py-4 px-5 text-right">Wins</th>
                    <th className="py-4 px-5 text-right">Losses</th>
                    <th className="py-4 px-5 text-right">Matches</th>
                    <th className="py-4 px-5 text-right">Win Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {loadState.data.items.map((player) => (
                    <tr
                      key={player.playerId}
                      className={
                        player.rank === 1
                          ? 'bg-[#38BDF8]/10 text-[#F0F7FC]'
                          : 'hover:bg-[#1C242F] text-[#EEF3F8]'
                      }
                    >
                      <td className="py-4 px-5">
                        <span
                          className={
                            player.rank === 1
                              ? 'inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#38BDF8] bg-[#38BDF8] text-[#07111A] font-bold'
                              : 'font-mono-tech font-semibold text-[#C2D8EB]'
                          }
                        >
                          {player.rank}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <p className="max-w-[320px] break-words font-semibold">{player.displayName}</p>
                      </td>
                      <td className="py-4 px-5 text-right font-mono-tech text-[#38BDF8]">{player.wins}</td>
                      <td className="py-4 px-5 text-right font-mono-tech text-[#C2D8EB]">{player.losses}</td>
                      <td className="py-4 px-5 text-right font-mono-tech text-[#EEF3F8]">{player.completedMatches}</td>
                      <td className="py-4 px-5 text-right font-mono-tech font-semibold text-[#38BDF8]">
                        {player.winRate.toFixed(1)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="md:hidden space-y-3">
              {loadState.data.items.map((player) => (
                <article
                  key={player.playerId}
                  className={
                    player.rank === 1
                      ? 'border border-[#38BDF8]/60 bg-[#38BDF8]/10 p-4'
                      : 'border border-white/12 bg-[#151B23] p-4'
                  }
                >
                  <div className="flex items-start gap-3 mb-4">
                    <span
                      className={
                        player.rank === 1
                          ? 'shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#38BDF8] text-[#07111A] font-bold'
                          : 'shrink-0 inline-flex h-9 w-9 items-center justify-center font-mono-tech font-semibold text-[#C2D8EB]'
                      }
                    >
                      {player.rank}
                    </span>
                    <p className="min-w-0 break-words pt-1.5 font-semibold text-[#EEF3F8]">
                      {player.displayName}
                    </p>
                  </div>
                  <dl className="grid grid-cols-2 gap-px bg-white/10 border border-white/10">
                    {[
                      ['Wins', player.wins],
                      ['Losses', player.losses],
                      ['Matches', player.completedMatches],
                      ['Win Rate', `${player.winRate.toFixed(1)}%`],
                    ].map(([label, value]) => (
                      <div key={String(label)} className="bg-[#151B23] p-3">
                        <dt className="text-[10px] uppercase tracking-[0.1em] text-[#8A9CB0]">{label}</dt>
                        <dd className="mt-1 font-mono-tech font-semibold text-[#38BDF8]">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>

            {loadState.data.totalPages > 1 && (
              <nav
                aria-label="Leaderboard pagination"
                className="mt-6 flex items-center justify-between gap-4"
              >
                <button
                  type="button"
                  onClick={() => changePage(page - 1)}
                  disabled={page <= 1}
                  className="min-h-[44px] px-4 text-xs font-bold uppercase tracking-[0.1em] border border-white/15 text-[#EEF3F8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>
                <p className="text-xs sm:text-sm font-mono-tech text-[#C2D8EB]">
                  Page {page} / {loadState.data.totalPages}
                </p>
                <button
                  type="button"
                  onClick={() => changePage(page + 1)}
                  disabled={page >= loadState.data.totalPages}
                  className="min-h-[44px] px-4 text-xs font-bold uppercase tracking-[0.1em] border border-white/15 text-[#EEF3F8] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </main>
  );
}
