import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Crown, RefreshCw, Shield, Trophy } from 'lucide-react';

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
  totalMatches?: number;
  totalCompletedMatches?: number;
}

type LoadState =
  | { kind: 'loading' }
  | { kind: 'success'; data: LeaderboardResponse }
  | { kind: 'empty'; data: LeaderboardResponse }
  | { kind: 'error'; message: string };

const DEFAULT_PAGE_SIZE = 50;
const PAGE_SIZE_OPTIONS = [10, 50, 100] as const;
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
    ) return null;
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
  ) return false;
  if (response.totalMatches !== undefined && typeof response.totalMatches !== 'number') return false;
  if (
    response.totalCompletedMatches !== undefined &&
    typeof response.totalCompletedMatches !== 'number'
  ) return false;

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

function MedalIcon({ rank }: { rank: number }) {
  if (rank === 1) return <Crown className="h-5 w-5" aria-hidden="true" />;
  if (rank === 2) return <Shield className="h-5 w-5" aria-hidden="true" />;
  return <Trophy className="h-5 w-5" aria-hidden="true" />;
}

export function LeaderboardPage() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZE_OPTIONS)[number]>(
    DEFAULT_PAGE_SIZE,
  );
  const [loadState, setLoadState] = useState<LoadState>({ kind: 'loading' });
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const apiOrigin = getSecureApiOrigin(import.meta.env.VITE_PROGRESSION_API_ORIGIN?.trim());

  const loadLeaderboard = useCallback(async () => {
    if (!apiOrigin) {
      setLoadState({ kind: 'error', message: 'Secure leaderboard API origin is not configured.' });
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
      url.searchParams.set('pageSize', String(pageSize));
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
        setLoadState({ kind: 'error', message: 'The leaderboard is temporarily rate limited. Wait briefly and retry.' });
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
        setLoadState({ kind: 'error', message: 'The leaderboard server is unavailable. Try again shortly.' });
        return;
      }
      if (!response.ok) {
        setLoadState({ kind: 'error', message: 'The leaderboard could not be loaded. Try again shortly.' });
        return;
      }
      if (!isLeaderboardResponse(body)) {
        setLoadState({ kind: 'error', message: 'The leaderboard returned an invalid response.' });
        return;
      }
      setLastUpdate(new Date());
      if (body.totalPlayers === 0 || body.items.length === 0) {
        setLoadState({ kind: 'empty', data: body });
        return;
      }
      setLoadState({ kind: 'success', data: body });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        setLoadState({ kind: 'error', message: 'The leaderboard request timed out. Check your connection and retry.' });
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
  }, [apiOrigin, page, pageSize]);

  useEffect(() => {
    void loadLeaderboard();
  }, [loadLeaderboard]);

  useEffect(() => {
    if (window.location.hash !== '#leaderboard') return undefined;
    const interval = window.setInterval(() => void loadLeaderboard(), REFRESH_INTERVAL_MS);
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

  const changePageSize = (nextPageSize: (typeof PAGE_SIZE_OPTIONS)[number]) => {
    setPageSize(nextPageSize);
    setPage(1);
  };

  const successData = loadState.kind === 'success' ? loadState.data : null;
  const topThree = useMemo(() => {
    if (!successData || page !== 1) return [];
    return [...successData.items]
      .filter((player) => player.rank <= 3)
      .sort((a, b) => a.rank - b.rank);
  }, [successData, page]);

  const rankingItems = useMemo(() => {
    if (!successData) return [];
    return page === 1
      ? successData.items.filter((player) => player.rank > 3)
      : successData.items;
  }, [successData, page]);

  const totalMatches = useMemo(() => {
    if (!successData) return null;
    if (typeof successData.totalMatches === 'number') return successData.totalMatches;
    if (typeof successData.totalCompletedMatches === 'number') return successData.totalCompletedMatches;
    return null;
  }, [successData]);

  const displayedLeader = successData?.items.find((player) => player.rank === 1)
    ?? successData?.items[0];
  const updatedLabel = lastUpdate
    ? lastUpdate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    : 'Syncing';

  const championCard = (player: LeaderboardItem, index: number) => {
    const isFirst = player.rank === 1;
    const rankLabel = player.rank === 1 ? 'Champion' : player.rank === 2 ? 'Runner-up' : 'Third place';
    return (
      <article
        key={player.playerId}
        className={`champion-card champion-card-${player.rank} ${
          isFirst ? 'lg:-translate-y-4' : ''
        }`}
        style={{ animationDelay: `${index * 110}ms` }}
      >
        <div className="champion-emblem" aria-label={`Rank ${player.rank}`}>
          <span className="champion-emblem-rank">#{player.rank}</span>
          <MedalIcon rank={player.rank} />
        </div>
        <p className="champion-rank-label">{rankLabel}</p>
        <h2 className="champion-name">{player.displayName}</h2>
        <div className="champion-divider" />
        <dl className="mt-5 grid grid-cols-2 gap-3">
          <div>
            <dt>Victories</dt>
            <dd>{player.wins}</dd>
          </div>
          <div>
            <dt>Win Rate</dt>
            <dd>{player.winRate.toFixed(1)}%</dd>
          </div>
        </dl>
      </article>
    );
  };

  return (
    <main className="leaderboard-shell relative overflow-hidden pt-24 pb-16 min-h-screen">
      <div className="leaderboard-radar leaderboard-radar-one" aria-hidden="true" />
      <div className="leaderboard-radar leaderboard-radar-two" aria-hidden="true" />
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <a
          href="#top"
          className="inline-flex items-center min-h-[44px] text-sm text-[#86D9F9] hover:text-[#C1EFFF] mb-5 transition-colors"
        >
          ← Back to DEAD LAGOON
        </a>

        <section className="leaderboard-hero mb-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(420px,.55fr)] lg:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-10 bg-[#38BDF8]" />
                <p className="text-xs font-bold tracking-[0.24em] uppercase text-[#78D7F8]">
                  Dead Lagoon Hall of Fame
                </p>
              </div>
              <h1 className="font-display text-[clamp(2.7rem,8vw,6.5rem)] font-bold leading-[0.88] uppercase text-[#F2F7FA] [text-wrap:balance]">
                Global
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#B4ECFF] to-[#38BDF8]">
                  Leaderboard
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-[#A7BBCB]">
                The world's most dangerous commanders
              </p>
            </div>

            <div className="leaderboard-hero-stats">
              <div>
                <p>Ranked Commanders</p>
                <strong>{data ? data.totalPlayers.toLocaleString('en-US') : '—'}</strong>
              </div>
              <div>
                <p>{totalMatches !== null ? 'Completed Matches' : 'Matches in API'}</p>
                <strong>{totalMatches !== null ? totalMatches.toLocaleString('en-US') : '—'}</strong>
              </div>
              <div>
                <p>Current Leader</p>
                <strong className="text-[#F2CD73]">{displayedLeader?.displayName ?? 'Awaiting'}</strong>
              </div>
              <div>
                <p>Last Update</p>
                <strong>{updatedLabel}</strong>
              </div>
            </div>
          </div>
        </section>

        {loadState.kind === 'loading' && (
          <section role="status" className="leaderboard-loading">
            <div className="tactical-radar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <p>Scanning naval records</p>
            <small>Synchronizing global combat archive</small>
          </section>
        )}

        {loadState.kind === 'error' && (
          <section role="alert" className="leaderboard-error">
            <div className="system-status-line">
              <span className="system-status-dot" />
              <p>Command channel interrupted</p>
            </div>
            <h2>Leaderboard unavailable</h2>
            <p>{loadState.message}</p>
            <button type="button" onClick={() => void loadLeaderboard()} className="leaderboard-primary-button">
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              Retry
            </button>
          </section>
        )}

        {loadState.kind === 'empty' && (
          <section className="leaderboard-empty">
            <div className="empty-radar" aria-hidden="true">
              <span />
            </div>
            <p className="empty-kicker">No active signals detected</p>
            <h2>The ocean is waiting for its first champions.</h2>
            <p>No commanders have entered the Global Leaderboard yet.</p>
            <p className="empty-final">Be among the first to make history.</p>
          </section>
        )}

        {loadState.kind === 'success' && (
          <>
            {topThree.length > 0 && (
              <section aria-label="Top three champions" className="mb-10">
                <div className="section-heading">
                  <div>
                    <p>Elite formation</p>
                    <h2>Top 3 Champions</h2>
                  </div>
                  <span>Hall of Fame / 01</span>
                </div>
                <div className="champions-grid">
                  {[...topThree].sort((a, b) => {
                    const order = [2, 1, 3];
                    return order.indexOf(a.rank) - order.indexOf(b.rank);
                  }).map((player, index) => championCard(player, index))}
                </div>
              </section>
            )}

            <section aria-labelledby="main-ranking-heading">
              <div className="section-heading mb-5">
                <div>
                  <p>Official standings</p>
                  <h2 id="main-ranking-heading">Main Ranking</h2>
                </div>
                <div className="ranking-controls">
                  <div className="page-size-control" aria-label="Rows per page">
                    {PAGE_SIZE_OPTIONS.map((option) => (
                      <button
                        type="button"
                        key={option}
                        className={pageSize === option ? 'active' : ''}
                        onClick={() => changePageSize(option)}
                        aria-pressed={pageSize === option}
                      >
                        TOP {option}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="refresh-button"
                    onClick={() => void loadLeaderboard()}
                    aria-label="Refresh leaderboard"
                  >
                    <RefreshCw className="h-4 w-4" aria-hidden="true" />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              {rankingItems.length === 0 ? (
                <div className="ranking-minimal-empty">
                  No additional commanders on this page.
                </div>
              ) : (
                <>
                  <div className="ranking-table-wrap hidden md:block">
                    <table className="ranking-table">
                      <thead>
                        <tr>
                          <th>Rank</th>
                          <th>Commander</th>
                          <th>Wins</th>
                          <th>Losses</th>
                          <th>Matches</th>
                          <th>Win Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rankingItems.map((player) => (
                          <tr
                            key={player.playerId}
                            className={player.rank <= 10 ? 'top-ten-row' : ''}
                            style={{ animationDelay: `${Math.min(player.rank, 50) * 18}ms` }}
                          >
                            <td>
                              <span className={player.rank <= 10 ? 'rank-badge ranked' : 'rank-badge'}>
                                {String(player.rank).padStart(2, '0')}
                              </span>
                            </td>
                            <td>
                              <div className="commander-cell">
                                <span className="commander-emblem" aria-hidden="true">
                                  {String(player.rank).padStart(2, '0').slice(-2)}
                                </span>
                                <div>
                                  <p>{player.displayName}</p>
                                  <small>Naval designation</small>
                                </div>
                              </div>
                            </td>
                            <td className="numeric wins">{player.wins}</td>
                            <td className="numeric">{player.losses}</td>
                            <td className="numeric">{player.completedMatches}</td>
                            <td>
                              <div className="win-rate-cell">
                                <div className="win-rate-track">
                                  <span style={{ width: `${Math.max(0, Math.min(player.winRate, 100))}%` }} />
                                </div>
                                <strong>{player.winRate.toFixed(1)}%</strong>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="md:hidden ranking-mobile">
                    {rankingItems.map((player) => (
                      <article
                        key={player.playerId}
                        className={`ranking-mobile-card ${player.rank <= 10 ? 'top-ten' : ''}`}
                      >
                        <div className="ranking-mobile-head">
                          <span className="rank-badge ranked">#{String(player.rank).padStart(2, '0')}</span>
                          <div>
                            <p>{player.displayName}</p>
                            <small>Naval designation</small>
                          </div>
                        </div>
                        <dl>
                          <div><dt>Wins</dt><dd>{player.wins}</dd></div>
                          <div><dt>Losses</dt><dd>{player.losses}</dd></div>
                          <div><dt>Matches</dt><dd>{player.completedMatches}</dd></div>
                          <div><dt>Win Rate</dt><dd>{player.winRate.toFixed(1)}%</dd></div>
                        </dl>
                        <div className="win-rate-track mt-3">
                          <span style={{ width: `${Math.max(0, Math.min(player.winRate, 100))}%` }} />
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {data && data.totalPages > 1 && (
                <nav aria-label="Leaderboard pagination" className="leaderboard-pagination">
                  <button
                    type="button"
                    onClick={() => changePage(page - 1)}
                    disabled={page <= 1}
                  >
                    Previous
                  </button>
                  <p><span>Page</span> {page} / {data.totalPages}</p>
                  <button
                    type="button"
                    onClick={() => changePage(page + 1)}
                    disabled={page >= data.totalPages}
                  >
                    Next
                  </button>
                </nav>
              )}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
