import { useState } from 'react';

const MATCH_STRUCTURE = [
  { label: 'Players', value: '2–6' },
  { label: 'Mode', value: 'Free-for-All' },
  { label: 'Teams', value: 'None' },
  { label: 'AI Opponents', value: 'None' },
  { label: 'Fleet Size', value: '12 Submarines / Player' },
  { label: 'Placement Time', value: '30 Seconds' },
  { label: 'Actions Per Turn', value: '2 Successful Actions' },
  { label: 'Default Turn Duration', value: '30 Seconds' },
];

const RULES_BREAKDOWN = [
  {
    title: 'Movement',
    points: [
      'A submarine can move to one adjacent hex.',
      'Movement is limited to the active player’s turn and available actions.',
      'Multiple submarines can occupy the same hex.',
    ],
  },
  {
    title: 'Turn System',
    points: [
      'Players take turns in sequence.',
      'A successful action consumes one action point.',
      'Rejected actions do not consume an action point or ammunition.',
      'If a player uses both actions, the turn advances.',
      'If the turn timer expires, the next living player receives the turn.',
    ],
  },
  {
    title: 'Elimination & Victory',
    points: [
      'A player is eliminated when they have no surviving submarines.',
      'Eliminated players cannot issue combat commands.',
      'The winner is the last player who has at least one surviving submarine.',
      'If all players are eliminated, there is no winner.',
    ],
  },
];

type DiagramMode = 'movement' | 'torpedo' | 'rocket' | 'mine';

export function GameRulesSection() {
  const [diagramMode, setDiagramMode] = useState<DiagramMode>('movement');

  return (
    <section
      id="game-rules"
      className="py-16 lg:py-24 bg-[#12171E] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
            Game Rules
          </p>
          <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[0.03em] mb-3 [text-wrap:balance]">
            Match Structure &amp; Combat Rules
          </h2>
          <p className="text-sm sm:text-base text-[#C4D1DF] leading-relaxed">
            Every Dead Lagoon match enforces sequential turns, two successful actions per turn,
            stackable hex occupancy, and strict elimination conditions.
          </p>
        </div>

        {/* Match Structure Specs Strip */}
        <div className="mb-10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-px bg-white/10 border border-white/12">
          {MATCH_STRUCTURE.map((item) => (
            <div key={item.label} className="bg-[#151B23] p-4">
              <p className="text-[11px] uppercase tracking-[0.08em] text-[#8A9CB0] mb-1">
                {item.label}
              </p>
              <p className="font-mono-tech text-xs sm:text-sm font-semibold text-[#EEF3F8]">
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Hex Tactical Rules Diagram */}
        <div className="mb-10 grid grid-cols-1 lg:grid-cols-12 bg-[#151B23] border border-white/12 overflow-hidden">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col items-center justify-center bg-[#0D1116]">
            {(() => {
              const HEX_R = 25;
              const hexCenter = (row: number, col: number) => ({
                cx: 102 + col * 45 + (row % 2 === 1 ? 22.5 : 0),
                cy: 62 + row * 39,
              });

              const moveOrigin = hexCenter(2, 3);
              const moveTarget = hexCenter(1, 3);
              const moveLegalCoords: [number, number][] = [
                [2, 2],
                [2, 4],
                [1, 2],
                [1, 3],
                [3, 2],
                [3, 3],
              ];

              const torpedoOrigin = hexCenter(3, 2);
              const torpedoPathCoords: [number, number][] = [
                [2, 3],
                [1, 3],
              ];
              const torpedoImpact = hexCenter(0, 4);
              const torpedoSixNeighbors: [number, number][] = [
                [3, 3],
                [4, 3],
                [4, 2],
                [3, 1],
                [2, 2],
                [2, 3],
              ];

              const rocketOrigin = hexCenter(3, 1);
              const rocketTarget = hexCenter(0, 5);

              const mineCenter = hexCenter(2, 3);
              const mineAdjacentCoords: [number, number][] = [
                [2, 2],
                [2, 4],
                [1, 2],
                [1, 3],
                [3, 2],
                [3, 3],
              ];

              const isCoordInList = (r: number, c: number, list: [number, number][]) =>
                list.some(([lr, lc]) => lr === r && lc === c);

              return (
                <svg
                  viewBox="0 0 520 300"
                  className="w-full max-w-lg h-auto"
                  role="img"
                  aria-label="Dead Lagoon hex movement and weapon rules diagram"
                >
                  <defs>
                    <marker
                      id="arrow-white"
                      markerWidth="7"
                      markerHeight="7"
                      refX="5.5"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 7 3.5, 0 7" fill="#F0F7FC" />
                    </marker>
                    <marker
                      id="arrow-cyan"
                      markerWidth="7"
                      markerHeight="7"
                      refX="5.5"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 7 3.5, 0 7" fill="#38BDF8" />
                    </marker>
                    <marker
                      id="arrow-amber"
                      markerWidth="7"
                      markerHeight="7"
                      refX="5.5"
                      refY="3.5"
                      orient="auto"
                    >
                      <polygon points="0 0, 7 3.5, 0 7" fill="#F59E0B" />
                    </marker>
                  </defs>

                  <rect
                    x="8"
                    y="8"
                    width="504"
                    height="284"
                    fill="#071B2E"
                    stroke="#38BDF8"
                    strokeOpacity="0.25"
                  />

                  {[0, 1, 2, 3, 4].map((row) =>
                    [0, 1, 2, 3, 4, 5, 6].map((col) => {
                      const { cx, cy } = hexCenter(row, col);
                      const pts = [0, 1, 2, 3, 4, 5]
                        .map((i) => {
                          const angle = (Math.PI / 3) * i - Math.PI / 6;
                          return `${cx + HEX_R * Math.cos(angle)},${cy + HEX_R * Math.sin(angle)}`;
                        })
                        .join(' ');

                      const isMoveOrigin = diagramMode === 'movement' && row === 2 && col === 3;
                      const isMoveLegal =
                        diagramMode === 'movement' && isCoordInList(row, col, moveLegalCoords);
                      const isMoveChosen = diagramMode === 'movement' && row === 1 && col === 3;

                      const isTorpedoOrigin = diagramMode === 'torpedo' && row === 3 && col === 2;
                      const isTorpedoPath =
                        diagramMode === 'torpedo' && isCoordInList(row, col, torpedoPathCoords);
                      const isTorpedoStop = diagramMode === 'torpedo' && row === 0 && col === 4;

                      const isRocketOrigin = diagramMode === 'rocket' && row === 3 && col === 1;
                      const isRocketTarget = diagramMode === 'rocket' && row === 0 && col === 5;

                      const isMineCenter = diagramMode === 'mine' && row === 2 && col === 3;
                      const isMineAdjacent =
                        diagramMode === 'mine' && isCoordInList(row, col, mineAdjacentCoords);

                      let fill = '#0B2C47';
                      let strokeColor = '#38BDF8';
                      let strokeOpacity = 0.4;
                      let strokeWidth = 1.2;

                      if (isMoveOrigin || isTorpedoOrigin || isRocketOrigin) {
                        fill = '#12466E';
                        strokeOpacity = 0.9;
                      }
                      if (isMoveLegal) {
                        fill = '#165E8A';
                        strokeColor = '#67D4FC';
                        strokeOpacity = 0.95;
                        strokeWidth = 1.6;
                      }
                      if (isMoveChosen) {
                        fill = '#1E7DB5';
                        strokeColor = '#F0F7FC';
                        strokeOpacity = 1;
                        strokeWidth = 2;
                      }
                      if (isTorpedoPath) {
                        fill = '#134A70';
                        strokeOpacity = 0.75;
                      }
                      if (isRocketTarget || isTorpedoStop || isMineCenter) {
                        fill = '#991B1B';
                        strokeColor = '#F87171';
                        strokeOpacity = 1;
                        strokeWidth = 1.8;
                      }
                      if (isMineAdjacent) {
                        fill = '#92400E';
                        strokeColor = '#FBBF24';
                        strokeOpacity = 0.85;
                        strokeWidth = 1.5;
                      }

                      return (
                        <g key={`${row}-${col}`}>
                          <polygon
                            points={pts}
                            fill={fill}
                            fillOpacity={0.92}
                            stroke={strokeColor}
                            strokeOpacity={strokeOpacity}
                            strokeWidth={strokeWidth}
                          />
                          {isMoveLegal && !isMoveChosen && (
                            <circle cx={cx} cy={cy} r="3.2" fill="#67D4FC" fillOpacity="0.85" />
                          )}
                        </g>
                      );
                    })
                  )}

                  {diagramMode === 'movement' && (
                    <g>
                      {/* Center-to-center move vector stopping cleanly at destination marker */}
                      <line
                        x1={moveOrigin.cx}
                        y1={moveOrigin.cy}
                        x2={moveTarget.cx - ((moveTarget.cx - moveOrigin.cx) / 45) * 7}
                        y2={moveTarget.cy - ((moveTarget.cy - moveOrigin.cy) / 45) * 7}
                        stroke="#F0F7FC"
                        strokeWidth="2.4"
                        strokeDasharray="4 3"
                        markerEnd="url(#arrow-white)"
                      />
                      {/* Stack of 2 friendly submarines on origin hex center */}
                      <circle cx={moveOrigin.cx - 6} cy={moveOrigin.cy} r="6.5" fill="#38BDF8" stroke="#04101C" strokeWidth="1.2" />
                      <circle cx={moveOrigin.cx + 6} cy={moveOrigin.cy} r="6.5" fill="#67D4FC" stroke="#04101C" strokeWidth="1.2" />
                      <circle cx={moveTarget.cx} cy={moveTarget.cy} r="6" fill="#04101C" fillOpacity="0.4" stroke="#F0F7FC" strokeWidth="2" />
                      <text x="260" y="276" textAnchor="middle" fill="#38BDF8" fontSize="11.5" fontWeight="600">
                        HIGHLIGHTED: ALL 6 LEGAL ADJACENT HEXES · STACKABLE HEX OCCUPANCY
                      </text>
                    </g>
                  )}

                  {diagramMode === 'torpedo' && (
                    <g>
                      {/* Subtle guides showing all 6 center-to-center firing axes */}
                      {torpedoSixNeighbors.map(([nr, nc]) => {
                        const n = hexCenter(nr, nc);
                        return (
                          <line
                            key={`${nr}-${nc}`}
                            x1={torpedoOrigin.cx}
                            y1={torpedoOrigin.cy}
                            x2={n.cx}
                            y2={n.cy}
                            stroke="#38BDF8"
                            strokeOpacity="0.32"
                            strokeWidth="1.3"
                            strokeDasharray="2 3"
                          />
                        );
                      })}
                      {/* Exact center-to-center straight hex line shot */}
                      <line
                        x1={torpedoOrigin.cx}
                        y1={torpedoOrigin.cy}
                        x2={torpedoImpact.cx - ((torpedoImpact.cx - torpedoOrigin.cx) / 135) * 9}
                        y2={torpedoImpact.cy - ((torpedoImpact.cy - torpedoOrigin.cy) / 135) * 9}
                        stroke="#38BDF8"
                        strokeWidth="2.8"
                        markerEnd="url(#arrow-cyan)"
                      />
                      <circle cx={torpedoOrigin.cx} cy={torpedoOrigin.cy} r="7.5" fill="#38BDF8" stroke="#04101C" strokeWidth="1.5" />
                      <circle cx={torpedoImpact.cx} cy={torpedoImpact.cy} r="7.5" fill="#EF4444" stroke="#FCA5A5" strokeWidth="1.5" />
                      <text x="260" y="276" textAnchor="middle" fill="#38BDF8" fontSize="11.5" fontWeight="600">
                        TORPEDO: CENTER-TO-CENTER ALONG 1 OF 6 AXES · STOPS AT FIRST OCCUPIED HEX
                      </text>
                    </g>
                  )}

                  {diagramMode === 'rocket' && (
                    <g>
                      <path
                        d={`M${rocketOrigin.cx} ${rocketOrigin.cy} Q255 32 ${rocketTarget.cx - 8} ${rocketTarget.cy - 2}`}
                        fill="none"
                        stroke="#F59E0B"
                        strokeWidth="2.5"
                        strokeDasharray="5 3"
                        markerEnd="url(#arrow-amber)"
                      />
                      <circle cx={rocketOrigin.cx} cy={rocketOrigin.cy} r="7.5" fill="#38BDF8" stroke="#04101C" strokeWidth="1.5" />
                      <circle cx={rocketTarget.cx} cy={rocketTarget.cy} r="7.5" fill="#EF4444" stroke="#FDE68A" strokeWidth="1.5" />
                      <text x="260" y="276" textAnchor="middle" fill="#F59E0B" fontSize="11.5" fontWeight="600">
                        ROCKET: UNLIMITED BOARD RANGE · HITS TARGET HEX CENTER ONLY
                      </text>
                    </g>
                  )}

                  {diagramMode === 'mine' && (
                    <g>
                      <circle cx={mineCenter.cx} cy={mineCenter.cy} r="8.5" fill="#EF4444" stroke="#F59E0B" strokeWidth="2" />
                      <text x="260" y="276" textAnchor="middle" fill="#F87171" fontSize="11.5" fontWeight="600">
                        MINE BLAST: DESTROYS MINE HEX + ALL 6 ADJACENT HEXES (INCL. OWNER)
                      </text>
                    </g>
                  )}
                </svg>
              );
            })()}
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#151B23]">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#38BDF8] mb-3">
                Interactive Rules Visual
              </p>
              <div
                className="flex flex-wrap gap-1.5 mb-6"
                role="tablist"
                aria-label="Hex rules diagram views"
              >
                {(
                  [
                    { id: 'movement', label: 'Hex Move' },
                    { id: 'torpedo', label: 'Torpedo' },
                    { id: 'rocket', label: 'Rocket' },
                    { id: 'mine', label: 'Naval Mine' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={diagramMode === tab.id}
                    onClick={() => setDiagramMode(tab.id)}
                    className={`px-3 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer ${
                      diagramMode === tab.id
                        ? 'bg-[#38BDF8] text-[#07111A]'
                        : 'bg-[#0E1217] text-[#B8C7D9] border border-white/12 hover:text-[#FFFFFF]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {diagramMode === 'movement' && (
                <p className="text-sm text-[#C4D1DF] leading-relaxed">
                  A submarine moves to one adjacent hex per movement action. Multiple submarines
                  can stack on the same hex tile, and each turn grants up to 2 successful actions
                  within 30 seconds.
                </p>
              )}
              {diagramMode === 'torpedo' && (
                <p className="text-sm text-[#C4D1DF] leading-relaxed">
                  Torpedoes fire straight in one of six hex directions, stopping at the first
                  occupied hex or battlefield edge and destroying every living submarine on the
                  impact hex.
                </p>
              )}
              {diagramMode === 'rocket' && (
                <p className="text-sm text-[#C4D1DF] leading-relaxed">
                  Rockets have unlimited ammunition and unlimited board range. They destroy all
                  living submarines on the target hex—including friendly submarines—without
                  affecting adjacent hexes.
                </p>
              )}
              {diagramMode === 'mine' && (
                <p className="text-sm text-[#C4D1DF] leading-relaxed">
                  When a submarine enters a mined hex, the mine triggers and destroys all living
                  submarines on that hex and all six adjacent hexes—including submarines owned by
                  the mine’s deployer.
                </p>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 text-xs text-[#8A9CB0]">
              Rejected actions do not consume an action point or ammunition.
            </div>
          </div>
        </div>

        {/* Movement, Turn System, Elimination & Victory Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/12">
          {RULES_BREAKDOWN.map((block) => (
            <div key={block.title} className="p-6 sm:p-7 bg-[#151B23]">
              <h3 className="font-display text-2xl font-bold uppercase text-[#EEF3F8] tracking-[0.03em] mb-4">
                {block.title}
              </h3>
              <ul className="space-y-2.5 text-sm text-[#C4D1DF] leading-relaxed">
                {block.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1 h-1 bg-[#38BDF8] shrink-0" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
