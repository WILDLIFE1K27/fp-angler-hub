import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin, Trophy, BookOpen, Compass, Plus, Search, Upload,
  Trash2, RotateCcw, Users, Calendar, Layers, Shield, Sparkles,
  Scale, CheckCircle2, X, Eye, Filter
} from 'lucide-react';

const WATERWAYS = [
  { id: 'cassowary-coast', name: 'Cassowary Coast', region: 'Australia', level: 44, type: 'estuary', species: ['Barramundi', 'Australian Bass', 'Murray Cod', 'Queensland Grouper', 'Bull Shark', 'Threadfin Salmon', 'Tribal Cod', 'Threadfin Void'] },
  { id: 'lone-star', name: 'Lone Star Lake', region: 'North America', level: 1, type: 'lake', species: ['Largemouth Bass', 'Bluegill', 'Channel Catfish', 'Black Crappie'] },
  { id: 'mudwater', name: 'Mudwater River', region: 'North America', level: 3, type: 'river', species: ['Spotted Bass', 'Channel Catfish', 'Common Carp', 'Flathead Catfish'] },
  { id: 'emerald-lake', name: 'Emerald Lake', region: 'North America', level: 6, type: 'lake', species: ['Walleye', 'Yellow Perch', 'Black Crappie'] },
  { id: 'nebraska', name: 'Nebraska River', region: 'North America', level: 10, type: 'river', species: ['Northern Pike', 'Channel Catfish', 'Sauger'] },
  { id: 'falcon-lake', name: 'Falcon Lake', region: 'North America', level: 14, type: 'lake', species: ['Largemouth Bass', 'Striped Bass', 'Flathead Catfish'] },
  { id: 'everglades', name: 'Everglades', region: 'North America', level: 18, type: 'delta', species: ['Peacock Bass', 'Florida Gar', 'Largemouth Bass', 'Tarpon'] },
  { id: 'red-river', name: 'Red River', region: 'North America', level: 22, type: 'river', species: ['Alligator Gar', 'Blue Catfish', 'Paddlefish'] },
  { id: 'dutch-canal', name: 'Dnipro / Ghent Canal', region: 'Europe', level: 24, type: 'canal', species: ['Zander', 'Common Bream', 'Tench', 'European Eel'] },
  { id: 'white-moose', name: 'White Moose Lake', region: 'North America', level: 26, type: 'alpine', species: ['Lake Trout', 'Brook Trout', 'Splake', 'Atlantic Salmon'] },
  { id: 'quanchkin', name: 'Quanchkin Lake', region: 'North America', level: 30, type: 'lake', species: ['Muskellunge', 'Hybrid Striped Bass', 'Channel Catfish'] },
  { id: 'saint-croix', name: 'Saint-Croix Lake', region: 'North America', level: 34, type: 'lake', species: ['Lake Sturgeon', 'Muskellunge', 'Smallmouth Bass'] },
  { id: 'san-joaquin', name: 'San Joaquin Delta', region: 'North America', level: 38, type: 'delta', species: ['White Sturgeon', 'Striped Bass', 'American Shad'] },
  { id: 'kandersteg', name: 'Kandersteg', region: 'Europe', level: 42, type: 'alpine', species: ['Alpine Char', 'Brown Trout', 'Grayling'] },
  { id: 'niber-river', name: 'Tiber / Neherrin River', region: 'Europe', level: 46, type: 'river', species: ['Barbel', 'Chub', 'Asp'] },
  { id: 'akhtuba', name: 'Akhtuba River', region: 'Europe', level: 50, type: 'river', species: ['Beluga', 'Volga Zander', 'Wels Catfish'] },
  { id: 'selenge', name: 'Selenge River', region: 'Asia', level: 54, type: 'river', species: ['Taimen', 'Lenok', 'Amur Pike'] },
  { id: 'marron-river', name: 'Marron River', region: 'South America', level: 58, type: 'river', species: ['Golden Dorado', 'Piraiba', 'Surubi'] },
  { id: 'maku-maku', name: 'Maku-Maku Lake', region: 'South America', level: 62, type: 'lake', species: ['Arapaima', 'Payara', 'Redtail Catfish'] },
  { id: 'amazonian-maze', name: 'Amazonian Maze', region: 'South America', level: 66, type: 'delta', species: ['Arowana', 'Electric Eel', 'Aimara'] },
  { id: 'congo-river', name: 'Congo River', region: 'Africa', level: 70, type: 'river', species: ['Goliath Tigerfish', 'Nile Perch', 'Electric Catfish'] },
  { id: 'blue-crab', name: 'Blue Crab Island', region: 'North America', level: 74, type: 'ocean', species: ['Bonefish', 'Permit', 'Red Drum'] },
  { id: 'kaiji-no-ri', name: 'Kaiji No Ri', region: 'Asia', level: 80, type: 'ocean', species: ['Bluefin Tuna', 'Amberjack', 'Yellowtail'] },
  { id: 'lesni-vila', name: 'Lesni Vila', region: 'Europe', level: 12, type: 'lake', species: ['Crucian Carp', 'Perch', 'Roach'] },
  { id: 'rocky-lake', name: 'Rocky Lake', region: 'North America', level: 8, type: 'lake', species: ['Rainbow Trout', 'Cutthroat Trout', 'Kokanee'] },
  { id: 'weeping-willow', name: 'Weeping Willow Fisheries', region: 'Europe', level: 36, type: 'lake', species: ['Mirror Carp', 'Ghost Carp', 'Leather Carp'] },
];

const INITIAL_MARKERS = [
  { id: 'm1', waterwayId: 'cassowary-coast', name: 'Mangrove Bend Drop', species: 'Barramundi', tier: 'Unique', zone: 'Freshwater River', x: 34, y: 42, bait: 'Topwater Frog / Paddle Tail', depth: '1.2m' },
  { id: 'm2', waterwayId: 'cassowary-coast', name: 'Tribal Snag Pool', species: 'Tribal Cod', tier: 'Monster', zone: 'Freshwater River', x: 24, y: 66, bait: 'Large Shiners', depth: '2.8m' },
  { id: 'm3', waterwayId: 'cassowary-coast', name: 'Reef Channel Buoy', species: 'Queensland Grouper', tier: 'Unique', zone: 'Saltwater Estuary', x: 71, y: 36, bait: 'Vertical Jig / Cut Bait', depth: '6.4m' },
  { id: 'm4', waterwayId: 'cassowary-coast', name: 'Void Tidal Eddy', species: 'Threadfin Void', tier: 'Monster', zone: 'Saltwater Estuary', x: 82, y: 61, bait: 'Heavy Swimbaits', depth: '5.1m' },
  { id: 'm5', waterwayId: 'lone-star', name: 'Lily Pad Cove', species: 'Largemouth Bass', tier: 'Trophy', zone: 'North Shore', x: 45, y: 35, bait: 'Texas Rig Worm', depth: '1.5m' },
  { id: 'm6', waterwayId: 'white-moose', name: 'Deep Trench', species: 'Lake Trout', tier: 'Unique', zone: 'Central Basin', x: 55, y: 52, bait: 'Spoon 28g', depth: '14.0m' },
];

const INITIAL_TOURNAMENTS = [
  { id: 't1', title: 'Cassowary Barra Classic', kind: 'Official', waterway: 'Cassowary Coast', status: 'Active', starts: '2026-12-30', prize: '50 BaitCoins + Rod Case', host: 'Fishing Planet HQ', players: 148, joined: false },
  { id: 't2', title: 'Estuary Monster Hunt', kind: 'Official', waterway: 'Cassowary Coast', status: 'Upcoming', starts: '2027-01-03', prize: '30 BaitCoins + Hat', host: 'Fishing Planet HQ', players: 92, joined: false },
  { id: 't3', title: 'Mount Vernon & Friends Catfish Cup', kind: 'Community', waterway: 'Red River', status: 'Active', starts: '2026-12-30', prize: 'Bragging Rights + Club Role', host: 'Rustic / Hooked Mafia', players: 18, joined: true },
  { id: 't4', title: 'Midnight Congo Tigerfish Sprint', kind: 'Community', waterway: 'Congo River', status: 'Upcoming', starts: '2027-01-05', prize: 'Discord Nitro Gift', host: 'Ocean Odyssey Crew', players: 27, joined: false },
];

const TIER_COLORS = {
  Common: 'bg-slate-500 text-white',
  Trophy: 'bg-amber-500 text-slate-950',
  Unique: 'bg-purple-500 text-white',
  Monster: 'bg-rose-600 text-white',
};

const STORAGE_KEY = 'fp_angler_hub_v1';

export default function App() {
  const [tab, setTab] = useState('map');
  const [selectedWaterwayId, setSelectedWaterwayId] = useState('cassowary-coast');
  const [regionFilter, setRegionFilter] = useState('All');
  const [tierFilter, setTierFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [addMode, setAddMode] = useState(false);
  const [draftCoords, setDraftCoords] = useState(null);
  const [newMarker, setNewMarker] = useState({ name: '', species: 'Barramundi', tier: 'Trophy', zone: 'Main Channel', bait: 'Spinner', depth: '2.0m' });

  const [markers, setMarkers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved.markers || INITIAL_MARKERS;
    } catch { return INITIAL_MARKERS; }
  });

  const [customMaps, setCustomMaps] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved.customMaps || {};
    } catch { return {}; }
  });

  const [showCustomMap, setShowCustomMap] = useState(true);

  const [tournaments, setTournaments] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved.tournaments || INITIAL_TOURNAMENTS;
    } catch { return INITIAL_TOURNAMENTS; }
  });

  const [showTourneyModal, setShowTourneyModal] = useState(false);
  const [newTourney, setNewTourney] = useState({ title: '', waterway: 'Cassowary Coast', status: 'Active', starts: '2027-01-10', prize: 'Custom Trophy', host: '' });

  const [kgInput, setKgInput] = useState('38.595');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ markers, customMaps, tournaments }));
    } catch {
      // Ignore quota errors on large screenshots
    }
  }, [markers, customMaps, tournaments]);

  const currentWaterway = useMemo(
    () => WATERWAYS.find(w => w.id === selectedWaterwayId) || WATERWAYS[0],
    [selectedWaterwayId]
  );

  const regions = ['All', ...Array.from(new Set(WATERWAYS.map(w => w.region)))];

  const filteredWaterways = useMemo(
    () => WATERWAYS.filter(w => regionFilter === 'All' || w.region === regionFilter),
    [regionFilter]
  );

  const visibleMarkers = useMemo(
    () => markers.filter(m =>
      m.waterwayId === currentWaterway.id &&
      (tierFilter === 'All' || m.tier === tierFilter) &&
      (!searchQuery.trim() ||
        m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.species.toLowerCase().includes(searchQuery.toLowerCase()))
    ),
    [markers, currentWaterway.id, tierFilter, searchQuery]
  );

  const handleMapClick = (e) => {
    if (!addMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
    setDraftCoords({ x, y });
  };

  const saveMarker = (e) => {
    e.preventDefault();
    if (!draftCoords || !newMarker.name.trim()) return;
    const item = {
      id: 'm-' + Date.now(),
      waterwayId: currentWaterway.id,
      ...newMarker,
      x: draftCoords.x,
      y: draftCoords.y,
    };
    setMarkers(prev => [item, ...prev]);
    setDraftCoords(null);
    setAddMode(false);
    setNewMarker({ name: '', species: currentWaterway.species[0] || 'Bass', tier: 'Trophy', zone: 'Main Channel', bait: 'Spinner', depth: '2.0m' });
  };

  const handleMapUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomMaps(prev => ({ ...prev, [currentWaterway.id]: reader.result }));
      setShowCustomMap(true);
    };
    reader.readAsDataURL(file);
  };

  const toggleJoinTourney = (id) => {
    setTournaments(prev => prev.map(t => t.id === id ? { ...t, joined: !t.joined, players: t.joined ? t.players - 1 : t.players + 1 } : t));
  };

  const createTourney = (e) => {
    e.preventDefault();
    if (!newTourney.title.trim()) return;
    setTournaments(prev => [{
      id: 't-' + Date.now(),
      kind: 'Community',
      players: 1,
      joined: true,
      host: newTourney.host.trim() || 'Community Angler',
      ...newTourney,
    }, ...prev]);
    setShowTourneyModal(false);
    setNewTourney({ title: '', waterway: 'Cassowary Coast', status: 'Active', starts: '2027-01-10', prize: 'Custom Trophy', host: '' });
  };

  const lbsValue = useMemo(() => {
    const n = parseFloat(kgInput);
    return Number.isFinite(n) ? (n * 2.20462262).toFixed(3) : '0.000';
  }, [kgInput]);

  const activeCustomImage = customMaps[currentWaterway.id];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-white text-base leading-none">FP Angler Hub</h1>
              <p className="text-xs text-slate-400 mt-0.5">Fishing Planet Maps, Marks & Tournaments</p>
            </div>
          </div>

          <nav className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'map', label: 'Fish Markers Map', icon: MapPin },
              { id: 'tournaments', label: 'Tournaments', icon: Trophy },
              { id: 'guide', label: "Angler's Guide", icon: BookOpen },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                  tab === id ? 'bg-emerald-500 text-slate-950' : 'text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{label}</span>
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-6">
        {tab === 'map' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <aside className="lg:col-span-4 space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-sm text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-emerald-400" />
                    Waterways ({filteredWaterways.length}/26)
                  </h2>
                  <select
                    value={regionFilter}
                    onChange={e => setRegionFilter(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200"
                  >
                    {regions.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                <div className="max-h-64 overflow-y-auto space-y-1 pr-1">
                  {filteredWaterways.map(w => (
                    <button
                      key={w.id}
                      onClick={() => { setSelectedWaterwayId(w.id); setDraftCoords(null); }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between transition ${
                        w.id === currentWaterway.id
                          ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-200'
                          : 'hover:bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      <div>
                        <div className="font-medium">{w.name}</div>
                        <div className="text-[11px] text-slate-400">{w.region} • {w.type}</div>
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">Lv.{w.level}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-white">Saved Markers ({visibleMarkers.length})</h3>
                  <button
                    onClick={() => { setAddMode(!addMode); setDraftCoords(null); }}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium ${
                      addMode ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500 text-slate-950'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {addMode ? 'Cancel Pin' : 'Add Marker'}
                  </button>
                </div>

                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <input
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      placeholder="Filter fish or spot..."
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-2 py-1.5 text-xs"
                    />
                  </div>
                  <select
                    value={tierFilter}
                    onChange={e => setTierFilter(e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs"
                  >
                    {['All', 'Common', 'Trophy', 'Unique', 'Monster'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {visibleMarkers.length === 0 && (
                    <p className="text-xs text-slate-400 py-4 text-center">No markers match this filter. Click Add Marker to drop one.</p>
                  )}
                  {visibleMarkers.map(m => (
                    <div key={m.id} className="bg-slate-800/70 border border-slate-700/70 rounded-xl p-2.5 flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-xs text-white">{m.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${TIER_COLORS[m.tier] || 'bg-slate-600'}`}>{m.tier}</span>
                        </div>
                        <div className="text-[11px] text-emerald-300 mt-0.5">{m.species} • {m.depth}</div>
                        <div className="text-[11px] text-slate-400">{m.bait} ({m.x}%, {m.y}%)</div>
                      </div>
                      <button
                        onClick={() => setMarkers(prev => prev.filter(item => item.id !== m.id))}
                        className="text-slate-400 hover:text-rose-400 p-1"
                        title="Delete marker"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </aside>

            <section className="lg:col-span-8 space-y-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-white">{currentWaterway.name}</h2>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      Unlock Lv.{currentWaterway.level}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Key Species: {currentWaterway.species.join(' • ')}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <label className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">
                    <Upload className="w-3.5 h-3.5 text-emerald-400" />
                    Upload Tablet Map
                    <input type="file" accept="image/*" onChange={handleMapUpload} className="hidden" />
                  </label>
                  {activeCustomImage && (
                    <>
                      <button
                        onClick={() => setShowCustomMap(v => !v)}
                        className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {showCustomMap ? 'SVG View' : 'Screenshot'}
                      </button>
                      <button
                        onClick={() => setCustomMaps(prev => { const next = { ...prev }; delete next[currentWaterway.id]; return next; })}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-300"
                        title="Reset uploaded map"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {addMode && (
                <div className="bg-amber-500/15 border border-amber-400/40 rounded-xl px-4 py-2.5 text-xs text-amber-200 flex items-center justify-between">
                  <span>Click anywhere on the map to position your new buoy marker.</span>
                  {draftCoords && <span className="font-mono">Coords: {draftCoords.x}%, {draftCoords.y}%</span>}
                </div>
              )}

              <div
                onClick={handleMapClick}
                className={`relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 select-none ${
                  addMode ? 'cursor-crosshair ring-2 ring-amber-400/60' : ''
                }`}
              >
                {activeCustomImage && showCustomMap ? (
                  <img src={activeCustomImage} alt={`${currentWaterway.name} map`} className="w-full h-full object-cover" />
                ) : (
                  <svg viewBox="0 0 1000 625" className="w-full h-full">
                    <defs>
                      <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                        <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
                      </pattern>
                    </defs>
                    <rect width="1000" height="625" fill="#0c2432" />
                    <path d="M0,130 C240,90 420,260 660,180 C810,130 920,170 1000,150 L1000,625 L0,625 Z" fill="#134e4a" opacity="0.55" />
                    <path d="M0,380 C210,330 370,480 610,430 C790,390 910,460 1000,440 L1000,625 L0,625 Z" fill="#0f766e" opacity="0.45" />
                    <ellipse cx="520" cy="315" rx="290" ry="155" fill="#0891b2" opacity="0.35" />
                    <rect width="1000" height="625" fill="url(#grid)" />
                    <text x="28" y="42" fill="#94a3b8" fontSize="18" fontFamily="monospace">
                      {currentWaterway.name.toUpperCase()} // TACTICAL OVERLAY
                    </text>
                  </svg>
                )}

                {visibleMarkers.map(m => (
                  <button
                    key={m.id}
                    onClick={(e) => { e.stopPropagation(); }}
                    style={{ left: `${m.x}%`, top: `${m.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 z-10"
                  >
                    <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${TIER_COLORS[m.tier] || 'bg-emerald-400'}`} />
                    <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition absolute left-1/2 -translate-x-1/2 bottom-6 whitespace-nowrap bg-slate-950/95 border border-slate-700 rounded-lg px-2.5 py-1.5 text-[11px] shadow-xl">
                      <div className="font-semibold text-white">{m.name}</div>
                      <div className="text-emerald-300">{m.species} ({m.tier})</div>
                      <div className="text-slate-400">{m.bait} • {m.depth}</div>
                    </div>
                  </button>
                ))}

                {draftCoords && (
                  <div
                    style={{ left: `${draftCoords.x}%`, top: `${draftCoords.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-amber-400 border-2 border-slate-950 animate-ping"
                  />
                )}
              </div>

              {draftCoords && (
                <form onSubmit={saveMarker} className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-5 gap-3">
                  <input
                    required
                    value={newMarker.name}
                    onChange={e => setNewMarker({ ...newMarker, name: e.target.value })}
                    placeholder="Spot name"
                    className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                  />
                  <input
                    required
                    value={newMarker.species}
                    onChange={e => setNewMarker({ ...newMarker, species: e.target.value })}
                    placeholder="Fish species"
                    className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                  />
                  <select
                    value={newMarker.tier}
                    onChange={e => setNewMarker({ ...newMarker, tier: e.target.value })}
                    className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                  >
                    {['Common', 'Trophy', 'Unique', 'Monster'].map(t => <option key={t}>{t}</option>)}
                  </select>
                  <input
                    value={newMarker.bait}
                    onChange={e => setNewMarker({ ...newMarker, bait: e.target.value })}
                    placeholder="Lure / Bait"
                    className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
                  />
                  <button type="submit" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold rounded-lg px-4 py-2 text-sm">
                    Save Buoy
                  </button>
                </form>
              )}
            </section>
          </div>
        )}

        {tab === 'tournaments' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white">Competitions & Active Tournaments</h2>
                <p className="text-sm text-slate-400">Official Fishing Planet events plus community-hosted tournaments.</p>
              </div>
              <button
                onClick={() => setShowTourneyModal(true)}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2 rounded-xl text-sm"
              >
                <Plus className="w-4 h-4" />
                Add Community Tournament
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {tournaments.map(t => (
                <div key={t.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                        t.kind === 'Official'
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}>
                        {t.kind}
                      </span>
                      <span className="text-xs text-slate-400">{t.status}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white">{t.title}</h3>
                    <p className="text-xs text-slate-400 flex flex-wrap gap-x-4 gap-y-1">
                      <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" /> {t.waterway}</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {t.starts}</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {t.players} anglers</span>
                    </p>
                    <p className="text-xs text-amber-300">Prize: {t.prize} • Host: {t.host}</p>
                  </div>

                  <button
                    onClick={() => toggleJoinTourney(t.id)}
                    className={`w-full py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition ${
                      t.joined
                        ? 'bg-slate-800 text-emerald-300 border border-emerald-500/40'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950'
                    }`}
                  >
                    {t.joined && <CheckCircle2 className="w-4 h-4" />}
                    {t.joined ? 'Registered (Leave)' : 'Join Tournament'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'guide' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-emerald-400" />
                Core Angler Checklist
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li className="bg-slate-800/60 rounded-xl p-3">
                  <strong className="text-white">Match Leader & Line Rating:</strong> Keep fluorocarbon/titanium leaders aligned with apex predators (Barramundi, Tigerfish, Pike) so bite-offs do not ruin tournament streaks.
                </li>
                <li className="bg-slate-800/60 rounded-xl p-3">
                  <strong className="text-white">Tidal & Barometric Windows:</strong> Shift from shallow flats to deeper channels when pressure drops or tide flow peaks.
                </li>
                <li className="bg-slate-800/60 rounded-xl p-3">
                  <strong className="text-white">Marker Buoys from Keepnet:</strong> Drop a buoy on every Unique or Monster catch so you can farm repeatable peak hours.
                </li>
              </ul>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Scale className="w-4 h-4 text-emerald-400" />
                Catch Weight Converter
              </h3>
              <label className="block text-xs text-slate-400">Kilograms (kg)</label>
              <input
                type="number"
                step="0.001"
                value={kgInput}
                onChange={e => setKgInput(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm font-mono"
              />
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-3">
                <div className="text-xs text-slate-400">Pounds (lbs)</div>
                <div className="text-2xl font-bold text-emerald-400 font-mono">{lbsValue} lbs</div>
              </div>
            </div>
          </div>
        )}
      </main>

      {showTourneyModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <form onSubmit={createTourney} className="bg-slate-900 border border-slate-700 rounded-2xl p-6 w-full max-w-md space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Shield className="w-4 h-4 text-emerald-400" />
                Create Community Tournament
              </h3>
              <button type="button" onClick={() => setShowTourneyModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              required
              value={newTourney.title}
              onChange={e => setNewTourney({ ...newTourney, title: e.target.value })}
              placeholder="Tournament name"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
            />
            <select
              value={newTourney.waterway}
              onChange={e => setNewTourney({ ...newTourney, waterway: e.target.value })}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
            >
              {WATERWAYS.map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
            <input
              value={newTourney.host}
              onChange={e => setNewTourney({ ...newTourney, host: e.target.value })}
              placeholder="Host name or club (e.g., Hooked Mafia)"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
            />
            <input
              value={newTourney.prize}
              onChange={e => setNewTourney({ ...newTourney, prize: e.target.value })}
              placeholder="Prize pool"
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm"
            />
            <button type="submit" className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold py-2 rounded-xl text-sm">
              Publish Tournament
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
