import { useEffect, useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Box,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  LayoutGrid,
  Table2,
  Trash2,
  Upload,
} from 'lucide-react';
import { SUBMARINE_CATALOG, SubmarineModel } from '../data/gameContent';
import { Submarine3DViewer } from './Submarine3DViewer';

type TierFilter = 'ALL' | 1 | 2 | 3;
type SortKey = 'unlock' | 'torpedo' | 'mine' | 'ammo';
type CatalogView = 'interactive' | 'compare' | 'table';

const AVAILABLE_SUBMARINES = SUBMARINE_CATALOG.filter((ship) => ship.matchmakingAvailable);
const LEGACY_A2 = SUBMARINE_CATALOG.find((ship) => ship.id === 'A2');

function parseRangeValue(val: string): number {
  if (val.toLowerCase().includes('entire')) return 999;
  const num = parseInt(val.replace(/[^0-9]/g, ''), 10);
  return Number.isNaN(num) ? 0 : num;
}

function parseAmmoValue(val: string): number {
  if (val.toLowerCase().includes('unlimited')) return 9999;
  const num = parseInt(val.replace(/[^0-9]/g, ''), 10);
  return Number.isNaN(num) ? 0 : num;
}

export function SubmarineFleetSection() {
  const [tierFilter, setTierFilter] = useState<TierFilter>('ALL');
  const [sortBy, setSortBy] = useState<SortKey>('unlock');
  const [viewMode, setViewMode] = useState<CatalogView>('interactive');
  const [selectedId, setSelectedId] = useState<SubmarineModel['id']>('A1');
  const [compareLeftId, setCompareLeftId] = useState<SubmarineModel['id']>('A1');
  const [compareRightId, setCompareRightId] = useState<SubmarineModel['id']>('E1');
  const [stageMode, setStageMode] = useState<'2d' | '3d'>('2d');
  const [customModels, setCustomModels] = useState<
    Record<string, { url: string; label: string; isObjectUrl: boolean }>
  >({});
  const [modelUrlInput, setModelUrlInput] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const createdObjectUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      createdObjectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  const filteredAndSorted = useMemo(() => {
    const base =
      tierFilter === 'ALL'
        ? AVAILABLE_SUBMARINES
        : AVAILABLE_SUBMARINES.filter((ship) => ship.tier === tierFilter);

    return [...base].sort((a, b) => {
      if (sortBy === 'torpedo') {
        return parseRangeValue(b.torpedoRange) - parseRangeValue(a.torpedoRange);
      }
      if (sortBy === 'mine') {
        return parseRangeValue(b.mineRange) - parseRangeValue(a.mineRange);
      }
      if (sortBy === 'ammo') {
        return parseAmmoValue(b.torpedoAmmo) - parseAmmoValue(a.torpedoAmmo);
      }
      return a.unlockMatches - b.unlockMatches;
    });
  }, [tierFilter, sortBy]);

  const activeShip =
    filteredAndSorted.find((s) => s.id === selectedId) ??
    filteredAndSorted[0] ??
    AVAILABLE_SUBMARINES[0];

  const activeIdx = filteredAndSorted.findIndex((s) => s.id === activeShip.id);

  const selectPrev = () => {
    const nextIdx = activeIdx <= 0 ? filteredAndSorted.length - 1 : activeIdx - 1;
    setSelectedId(filteredAndSorted[nextIdx].id);
  };

  const selectNext = () => {
    const nextIdx = activeIdx >= filteredAndSorted.length - 1 ? 0 : activeIdx + 1;
    setSelectedId(filteredAndSorted[nextIdx].id);
  };

  const leftShip =
    AVAILABLE_SUBMARINES.find((s) => s.id === compareLeftId) ?? AVAILABLE_SUBMARINES[0];
  const rightShip =
    AVAILABLE_SUBMARINES.find((s) => s.id === compareRightId) ?? AVAILABLE_SUBMARINES[7];

  const activeCustomModel = customModels[activeShip.id];

  const handleModelFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    createdObjectUrlsRef.current.push(objectUrl);
    setCustomModels((prev) => ({
      ...prev,
      [activeShip.id]: { url: objectUrl, label: file.name, isObjectUrl: true },
    }));
    setStageMode('3d');
    e.target.value = '';
  };

  const handleLoadModelUrl = () => {
    const trimmed = modelUrlInput.trim();
    if (!trimmed) return;
    setCustomModels((prev) => ({
      ...prev,
      [activeShip.id]: { url: trimmed, label: trimmed, isObjectUrl: false },
    }));
    setModelUrlInput('');
    setStageMode('3d');
  };

  const handleClearCustomModel = () => {
    const existing = customModels[activeShip.id];
    if (existing?.isObjectUrl) {
      URL.revokeObjectURL(existing.url);
    }
    setCustomModels((prev) => {
      const next = { ...prev };
      delete next[activeShip.id];
      return next;
    });
  };

  const torpedoPercent = Math.min(
    100,
    Math.round((parseRangeValue(activeShip.torpedoRange) / 13) * 100)
  );
  const mineRaw = parseRangeValue(activeShip.mineRange);
  const minePercent = mineRaw >= 999 ? 100 : Math.min(100, Math.round((mineRaw / 13) * 100));

  return (
    <section
      id="submarine-fleet"
      className="py-16 lg:py-24 bg-[#0E1217] border-t border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Hangar Header & Controls */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#38BDF8] mb-2">
              Submarine Hangar · 9 Available
            </p>
            <h2 className="font-display font-bold uppercase text-[#EEF3F8] text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] tracking-[0.03em] [text-wrap:balance]">
              Interactive Submarine Catalog
            </h2>
            <p className="text-sm text-[#B8C7D9] mt-2.5 max-w-2xl leading-relaxed">
              Select any hull from Tiers 1–3 to inspect verified weapon ranges, shared ammo pools,
              unlock requirements, optional 3D `.glb` hull view, or side-by-side comparison.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Tier Filter */}
            <div
              className="flex items-center bg-[#151B23] p-1 border border-white/12"
              role="tablist"
              aria-label="Filter available submarines by tier"
            >
              {(
                [
                  { id: 'ALL', label: 'All (9)' },
                  { id: 1, label: 'Tier 1' },
                  { id: 2, label: 'Tier 2' },
                  { id: 3, label: 'Tier 3' },
                ] as const
              ).map((tab) => (
                <button
                  key={String(tab.id)}
                  type="button"
                  role="tab"
                  aria-selected={tierFilter === tab.id}
                  onClick={() => {
                    setTierFilter(tab.id);
                    const firstMatch =
                      tab.id === 'ALL'
                        ? AVAILABLE_SUBMARINES[0]
                        : AVAILABLE_SUBMARINES.find((s) => s.tier === tab.id);
                    if (firstMatch) setSelectedId(firstMatch.id);
                  }}
                  className={`px-3 py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                    tierFilter === tab.id
                      ? 'bg-[#38BDF8] text-[#07111A]'
                      : 'text-[#B8C7D9] hover:text-[#FFFFFF]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Sort Selector */}
            <label className="inline-flex items-center gap-2 bg-[#151B23] border border-white/12 px-3 py-2 text-xs text-[#8A9CB0]">
              <span className="uppercase tracking-[0.08em]">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="bg-transparent text-[#EEF3F8] font-semibold focus:outline-none cursor-pointer"
                aria-label="Sort available submarines"
              >
                <option value="unlock" className="bg-[#151B23]">
                  Unlock Matches
                </option>
                <option value="torpedo" className="bg-[#151B23]">
                  Torpedo Range
                </option>
                <option value="mine" className="bg-[#151B23]">
                  Mine Range
                </option>
                <option value="ammo" className="bg-[#151B23]">
                  Ammo Capacity
                </option>
              </select>
            </label>

            {/* View Switch */}
            <div className="flex items-center bg-[#151B23] p-1 border border-white/12">
              <button
                type="button"
                onClick={() => setViewMode('interactive')}
                className={`px-3 py-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase cursor-pointer whitespace-nowrap ${
                  viewMode === 'interactive'
                    ? 'bg-[#38BDF8] text-[#07111A]'
                    : 'text-[#B8C7D9] hover:text-[#FFFFFF]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Hangar</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('compare')}
                className={`px-3 py-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase cursor-pointer whitespace-nowrap ${
                  viewMode === 'compare'
                    ? 'bg-[#38BDF8] text-[#07111A]'
                    : 'text-[#B8C7D9] hover:text-[#FFFFFF]'
                }`}
              >
                <ArrowLeftRight className="w-3.5 h-3.5" />
                <span>Compare</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`px-3 py-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase cursor-pointer whitespace-nowrap ${
                  viewMode === 'table'
                    ? 'bg-[#38BDF8] text-[#07111A]'
                    : 'text-[#B8C7D9] hover:text-[#FFFFFF]'
                }`}
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>Table</span>
              </button>
            </div>
          </div>
        </div>

        {/* VIEW 1: HANGAR SPOTLIGHT + 9-SHIP DOCK */}
        {viewMode === 'interactive' && (
          <div className="space-y-4">
            {/* Active Submarine Hangar Inspector */}
            <div className="grid grid-cols-1 lg:grid-cols-12 bg-[#151B23] border border-white/12 overflow-hidden items-stretch">
              {/* Left: Steel Hangar Stage (2D / 3D .GLB) */}
              <div className="lg:col-span-7 hangar-grid relative min-h-[340px] sm:min-h-[430px] flex flex-col items-center justify-between p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-white/10">
                <div className="w-full flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8C7D9]">
                  <span className="font-mono-tech uppercase text-[#38BDF8]">
                    Tier {activeShip.tier} · {activeIdx + 1} / {filteredAndSorted.length}
                  </span>

                  <div className="flex items-center bg-[#0E1217] p-1 border border-white/15">
                    <button
                      type="button"
                      onClick={() => setStageMode('2d')}
                      className={`px-2.5 py-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase cursor-pointer ${
                        stageMode === '2d'
                          ? 'bg-[#38BDF8] text-[#07111A]'
                          : 'text-[#B8C7D9] hover:text-[#FFFFFF]'
                      }`}
                    >
                      <ImageIcon className="w-3 h-3" />
                      <span>Render</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setStageMode('3d')}
                      className={`px-2.5 py-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase cursor-pointer ${
                        stageMode === '3d'
                          ? 'bg-[#38BDF8] text-[#07111A]'
                          : 'text-[#B8C7D9] hover:text-[#FFFFFF]'
                      }`}
                    >
                      <Box className="w-3 h-3" />
                      <span>3D (.GLB)</span>
                    </button>
                  </div>
                </div>

                <div className="flex-1 flex flex-col items-center justify-center w-full py-4">
                  {stageMode === '2d' && activeShip.image && (
                    <img
                      key={activeShip.id}
                      src={activeShip.image}
                      alt={`Dead Lagoon submarine ${activeShip.name}`}
                      referrerPolicy="no-referrer"
                      className="max-h-64 sm:max-h-72 w-auto object-contain drop-shadow-[0_24px_32px_rgba(0,0,0,0.6)]"
                    />
                  )}

                  {stageMode === '3d' && activeCustomModel && (
                    <div className="w-full space-y-2">
                      <Submarine3DViewer
                        modelUrl={activeCustomModel.url}
                        shipName={activeShip.name}
                      />
                      <div className="flex items-center justify-between gap-2 text-[11px] text-[#B8C7D9] px-1">
                        <span className="truncate font-mono-tech">
                          Loaded: {activeCustomModel.label}
                        </span>
                        <button
                          type="button"
                          onClick={handleClearCustomModel}
                          className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {stageMode === '3d' && !activeCustomModel && (
                    <div className="w-full max-w-md border border-dashed border-white/25 bg-[#0E1217]/85 p-6 text-center space-y-4">
                      <Box className="w-8 h-8 text-[#38BDF8] mx-auto" />
                      <div>
                        <p className="font-display text-xl uppercase text-[#EEF3F8] tracking-wide">
                          Load {activeShip.name} 3D Hull (.GLB / .GLTF)
                        </p>
                        <p className="text-xs text-[#8A9CB0] mt-1 leading-relaxed">
                          Inspect your real 3D submarine model directly in WebGL with 360-degree
                          orbit controls—no server upload required.
                        </p>
                      </div>

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept=".glb,.gltf"
                        onChange={handleModelFileChange}
                        className="hidden"
                      />

                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full px-4 py-2.5 inline-flex items-center justify-center gap-2 bg-[#38BDF8] text-[#07111A] text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#7DD3FC] transition-colors cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>Select Local .GLB / .GLTF File</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <input
                          type="url"
                          value={modelUrlInput}
                          onChange={(e) => setModelUrlInput(e.target.value)}
                          placeholder="Or paste hosted .glb URL..."
                          className="flex-1 bg-[#151B23] border border-white/15 px-3 py-2 text-xs text-[#EEF3F8] placeholder:text-[#74879B] focus:outline-none focus:border-[#38BDF8]"
                        />
                        <button
                          type="button"
                          onClick={handleLoadModelUrl}
                          className="px-3 py-2 bg-[#151B23] border border-white/20 text-xs font-semibold uppercase text-[#38BDF8] hover:border-[#38BDF8] cursor-pointer"
                        >
                          Load
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                <div className="w-full flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={selectPrev}
                      className="w-10 h-10 inline-flex items-center justify-center bg-[#0E1217] border border-white/15 text-[#EEF3F8] hover:border-[#38BDF8] hover:text-[#38BDF8] cursor-pointer"
                      aria-label="Previous submarine"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={selectNext}
                      className="w-10 h-10 inline-flex items-center justify-center bg-[#0E1217] border border-white/15 text-[#EEF3F8] hover:border-[#38BDF8] hover:text-[#38BDF8] cursor-pointer"
                      aria-label="Next submarine"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCompareLeftId(activeShip.id);
                      if (compareRightId === activeShip.id) {
                        setCompareRightId(activeShip.id === 'E2' ? 'A1' : 'E2');
                      }
                      setViewMode('compare');
                    }}
                    className="px-4 py-2 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase bg-[#0E1217] border border-white/20 text-[#EEF3F8] hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>Compare {activeShip.name}</span>
                  </button>
                </div>
              </div>

              {/* Right: Technical Spec Sheet */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-[#151B23]">
                <div>
                  <h3 className="font-display text-4xl sm:text-5xl font-bold uppercase text-[#FFFFFF] tracking-[0.04em] mb-2">
                    {activeShip.name}
                    {activeShip.subtitle ? ` — ${activeShip.subtitle}` : ''}
                  </h3>
                  <p className="text-sm text-[#C4D1DF] leading-relaxed mb-6">{activeShip.notes}</p>

                  {/* Weapon Range Bars */}
                  <div className="space-y-4 mb-6 p-4 bg-[#0E1217] border border-white/10">
                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="uppercase tracking-[0.08em] text-[#8A9CB0]">
                          Torpedo Range (Max 13 Hexes)
                        </span>
                        <span className="font-mono-tech font-semibold text-[#38BDF8]">
                          {activeShip.torpedoRange}
                        </span>
                      </div>
                      <div className="h-2 bg-[#1D2631] overflow-hidden">
                        <div
                          className="h-full bg-[#38BDF8] transition-all duration-300"
                          style={{ width: `${torpedoPercent}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="uppercase tracking-[0.08em] text-[#8A9CB0]">
                          Mine Deployment Range
                        </span>
                        <span className="font-mono-tech font-semibold text-[#38BDF8]">
                          {activeShip.mineRange}
                        </span>
                      </div>
                      <div className="h-2 bg-[#1D2631] overflow-hidden">
                        <div
                          className="h-full bg-[#7DD3FC] transition-all duration-300"
                          style={{ width: `${minePercent}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="uppercase tracking-[0.08em] text-[#8A9CB0]">
                          Rocket Range
                        </span>
                        <span className="font-mono-tech font-semibold text-[#38BDF8]">
                          {activeShip.rocketRange} (Unlimited)
                        </span>
                      </div>
                      <div className="h-2 bg-[#1D2631] overflow-hidden">
                        <div className="h-full bg-[#93C5FD] w-full" />
                      </div>
                    </div>
                  </div>

                  {/* Verified Catalog Values */}
                  <dl className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-5 border-t border-white/10 text-xs">
                    <div>
                      <dt className="text-[#8A9CB0] uppercase tracking-[0.08em]">Tier</dt>
                      <dd className="font-mono-tech text-base font-semibold text-[#EEF3F8] mt-1">
                        Tier {activeShip.tier}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#8A9CB0] uppercase tracking-[0.08em]">Torpedoes</dt>
                      <dd className="font-mono-tech text-base font-semibold text-[#EEF3F8] mt-1">
                        {activeShip.torpedoAmmo}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#8A9CB0] uppercase tracking-[0.08em]">Mines</dt>
                      <dd className="font-mono-tech text-base font-semibold text-[#EEF3F8] mt-1">
                        {activeShip.mineAmmo}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#8A9CB0] uppercase tracking-[0.08em]">Rockets</dt>
                      <dd className="font-mono-tech text-base font-semibold text-[#38BDF8] mt-1">
                        {activeShip.rocketAmmo}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[#8A9CB0] uppercase tracking-[0.08em]">
                        Unlock Requirement
                      </dt>
                      <dd className="text-sm font-semibold text-[#EEF3F8] mt-1">
                        {activeShip.progressionRequirement}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A9CB0]">
                  <span>All 12 ships in a match use {activeShip.name}.</span>
                  {activeShip.shopProductId && (
                    <span className="font-mono-tech text-[#38BDF8]">
                      Unlock ID: {activeShip.shopProductId} (Unverified)
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Bottom War Thunder-style Vehicle Selection Ribbon */}
            <div
              className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2"
              role="listbox"
              aria-label="Select submarine from catalog"
            >
              {filteredAndSorted.map((ship) => {
                const isSelected = ship.id === activeShip.id;
                const has3d = Boolean(customModels[ship.id]);
                return (
                  <button
                    key={ship.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => setSelectedId(ship.id)}
                    className={`group p-3 border text-left transition-colors cursor-pointer flex flex-col items-center ${
                      isSelected
                        ? 'bg-[#1C2836] border-[#38BDF8]'
                        : 'bg-[#151B23] border-white/10 hover:border-white/30'
                    }`}
                  >
                    <div className="h-14 w-full flex items-center justify-center mb-2">
                      {ship.image && (
                        <img
                          src={ship.image}
                          alt={`Submarine ${ship.name}`}
                          referrerPolicy="no-referrer"
                          className="max-h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="w-full flex items-baseline justify-between gap-1">
                      <span className="font-display text-lg font-bold text-[#EEF3F8]">
                        {ship.name}
                      </span>
                      <span className="font-mono-tech text-[10px] text-[#38BDF8]">
                        {has3d ? '3D' : `T${ship.tier}`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 2: SIDE-BY-SIDE 2-SHIP COMPARATOR */}
        {viewMode === 'compare' && (
          <div className="bg-[#151B23] border border-white/12 p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {[
                {
                  label: 'First Submarine',
                  value: compareLeftId,
                  onChange: setCompareLeftId,
                  ship: leftShip,
                },
                {
                  label: 'Second Submarine',
                  value: compareRightId,
                  onChange: setCompareRightId,
                  ship: rightShip,
                },
              ].map((slot) => (
                <div
                  key={slot.label}
                  className="hangar-grid border border-white/12 p-5 flex flex-col items-center"
                >
                  <div className="w-full flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#8A9CB0]">
                      {slot.label}
                    </span>
                    <select
                      value={slot.value}
                      onChange={(e) => slot.onChange(e.target.value as SubmarineModel['id'])}
                      className="bg-[#0E1217] border border-white/20 px-3 py-1.5 text-sm font-display font-bold text-[#EEF3F8] cursor-pointer focus:outline-none focus:border-[#38BDF8]"
                    >
                      {AVAILABLE_SUBMARINES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} (Tier {s.tier})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="h-44 flex items-center justify-center">
                    {slot.ship.image && (
                      <img
                        src={slot.ship.image}
                        alt={`Submarine ${slot.ship.name}`}
                        referrerPolicy="no-referrer"
                        className="max-h-40 w-auto object-contain drop-shadow-xl"
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto border border-white/12">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0E1217] border-b border-white/12 text-xs uppercase tracking-[0.1em] text-[#8A9CB0]">
                    <th className="py-3 px-4">Specification</th>
                    <th className="py-3 px-4 text-[#38BDF8] font-display text-base">
                      {leftShip.name}
                    </th>
                    <th className="py-3 px-4 text-[#38BDF8] font-display text-base">
                      {rightShip.name}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8 text-xs sm:text-sm font-mono-tech">
                  <tr>
                    <td className="py-3 px-4 font-sans text-[#8A9CB0]">Matchmaking Tier</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">Tier {leftShip.tier}</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">Tier {rightShip.tier}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans text-[#8A9CB0]">Torpedo Range</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">{leftShip.torpedoRange}</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">{rightShip.torpedoRange}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans text-[#8A9CB0]">Mine Range</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">{leftShip.mineRange}</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">{rightShip.mineRange}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans text-[#8A9CB0]">Rocket Range</td>
                    <td className="py-3 px-4 text-[#38BDF8]">{leftShip.rocketRange}</td>
                    <td className="py-3 px-4 text-[#38BDF8]">{rightShip.rocketRange}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans text-[#8A9CB0]">Torpedo Ammo</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">{leftShip.torpedoAmmo}</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">{rightShip.torpedoAmmo}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans text-[#8A9CB0]">Mine Ammo</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">{leftShip.mineAmmo}</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">{rightShip.mineAmmo}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans text-[#8A9CB0]">Rocket Ammo</td>
                    <td className="py-3 px-4 text-[#38BDF8]">{leftShip.rocketAmmo}</td>
                    <td className="py-3 px-4 text-[#38BDF8]">{rightShip.rocketAmmo}</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-sans text-[#8A9CB0]">Completed Matches Unlock</td>
                    <td className="py-3 px-4 text-[#EEF3F8]">
                      {leftShip.unlockMatches.toLocaleString('en-US')}
                    </td>
                    <td className="py-3 px-4 text-[#EEF3F8]">
                      {rightShip.unlockMatches.toLocaleString('en-US')}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* VIEW 3: FULL 9-SUBMARINE TABLE */}
        {viewMode === 'table' && (
          <div className="overflow-x-auto bg-[#151B23] border border-white/12">
            <table className="w-full text-left border-collapse min-w-[880px]">
              <thead>
                <tr className="border-b border-white/12 bg-[#0E1217] text-[11px] uppercase tracking-[0.1em] text-[#8A9CB0]">
                  <th className="py-3.5 px-4">Submarine</th>
                  <th className="py-3.5 px-4">Tier</th>
                  <th className="py-3.5 px-4">Torpedo Range</th>
                  <th className="py-3.5 px-4">Mine Range</th>
                  <th className="py-3.5 px-4">Rocket Range</th>
                  <th className="py-3.5 px-4">Torpedoes</th>
                  <th className="py-3.5 px-4">Mines</th>
                  <th className="py-3.5 px-4">Rockets</th>
                  <th className="py-3.5 px-4">Unlock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 text-xs">
                {filteredAndSorted.map((ship) => (
                  <tr
                    key={ship.id}
                    onClick={() => {
                      setSelectedId(ship.id);
                      setViewMode('interactive');
                    }}
                    className="hover:bg-[#1C242F] cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-4 font-display text-base font-bold text-[#EEF3F8]">
                      {ship.name}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tech text-[#38BDF8]">Tier {ship.tier}</td>
                    <td className="py-3.5 px-4 font-mono-tech text-[#D8E2EC]">
                      {ship.torpedoRange}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tech text-[#D8E2EC]">{ship.mineRange}</td>
                    <td className="py-3.5 px-4 font-mono-tech text-[#38BDF8]">
                      {ship.rocketRange}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tech text-[#D8E2EC]">
                      {ship.torpedoAmmo}
                    </td>
                    <td className="py-3.5 px-4 font-mono-tech text-[#D8E2EC]">{ship.mineAmmo}</td>
                    <td className="py-3.5 px-4 font-mono-tech text-[#38BDF8]">{ship.rocketAmmo}</td>
                    <td className="py-3.5 px-4 text-[#D8E2EC]">{ship.progressionRequirement}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Legacy A2 Notice */}
        {LEGACY_A2 && (
          <div className="mt-6 p-4 sm:p-5 bg-[#151B23] border border-amber-400/35 flex items-start gap-3.5">
            <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.1em] text-amber-300 mb-0.5">
                A2 · Unavailable for Matchmaking
              </p>
              <p className="text-xs sm:text-sm text-[#C4D1DF] leading-relaxed">
                {LEGACY_A2.notes} It is excluded from the 9-ship interactive hangar catalog above.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
