import React, { useState, useEffect, useMemo } from 'react';
import {
  MapPin, Trophy, BookOpen, Compass, Plus, Search, Upload,
  Trash2, RotateCcw, Users, Calendar, Layers, Shield, Sparkles,
  Scale, CheckCircle2, X, Eye, Sliders, Check, Ban, UserPlus,
  Download, Lock, AlertTriangle
} from 'lucide-react';

// Current active Fishing Planet waterways (29 locations; Akhtuba River & Creuse River removed)
const WATERWAYS = [
  { id: 'lone-star', name: 'Lone Star Lake', location: 'Texas', region: 'North America', level: 1, type: 'lake', species: ['Largemouth Bass', 'Bluegill', 'Channel Catfish', 'Black Crappie'] },
  { id: 'lesni-vila', name: 'Lesni Vila Fishery', location: 'Czech Republic', region: 'Europe', level: 3, type: 'pond', species: ['Crucian Carp', 'Perch', 'Roach', 'Tench'] },
  { id: 'mudwater', name: 'Mudwater River', location: 'Missouri', region: 'North America', level: 4, type: 'river', species: ['Spotted Bass', 'Channel Catfish', 'Common Carp', 'Bowfin'] },
  { id: 'rocky-lake', name: 'Rocky Lake', location: 'Colorado', region: 'North America', level: 5, type: 'alpine', species: ['Rainbow Trout', 'Cutthroat Trout', 'Colorado Golden Trout'] },
  { id: 'emerald-lake', name: 'Emerald Lake', location: 'New York', region: 'North America', level: 8, type: 'lake', species: ['Walleye', 'Yellow Perch', 'Northern Pike', 'Chain Pickerel'] },
  { id: 'neherrin', name: 'Neherrin River', location: 'North Carolina', region: 'North America', level: 10, type: 'river', species: ['Largemouth Bass', 'Smallmouth Bass', 'Black Crappie', 'Longnose Gar'] },
  { id: 'ghent-terneuzen', name: 'Ghent-Terneuzen Canal', location: 'Netherlands', region: 'Europe', level: 12, type: 'canal', species: ['Zander', 'Common Bream', 'Tench', 'European Eel'] },
  { id: 'falcon-lake', name: 'Falcon Lake', location: 'Oregon', region: 'North America', level: 14, type: 'lake', species: ['Rainbow Trout', 'Brown Trout', 'Smallmouth Bass', 'Oregon Trout'] },
  { id: 'everglades', name: 'Everglades', location: 'Florida', region: 'North America', level: 18, type: 'delta', species: ['Peacock Bass', 'Florida Gar', 'Largemouth Bass', 'Tarpon'] },
  { id: 'tiber-river', name: 'Tiber River', location: 'Italy', region: 'Europe', level: 20, type: 'river', species: ['Barbel', 'Chub', 'Asp', 'European Carp'] },
  { id: 'white-moose', name: 'White Moose Lake', location: 'Alberta', region: 'North America', level: 22, type: 'alpine', species: ['Lake Trout', 'Brook Trout', 'Splake', 'Atlantic Salmon'] },
  { id: 'quanchkin', name: 'Quanchkin Lake', location: 'Louisiana', region: 'North America', level: 26, type: 'delta', species: ['Alligator Gar', 'Blue Catfish', 'Largemouth Bass', 'Flathead Catfish'] },
  { id: 'saint-croix', name: 'Saint-Croix Lake', location: 'Michigan', region: 'North America', level: 30, type: 'lake', species: ['Lake Sturgeon', 'Muskellunge', 'Northern Pike', 'Smallmouth Bass'] },
  { id: 'san-joaquin', name: 'San Joaquin Delta', location: 'California', region: 'North America', level: 34, type: 'delta', species: ['White Sturgeon', 'Striped Bass', 'Chinook Salmon', 'Common Carp'] },
  { id: 'kaniq-creek', name: 'Kaniq Creek', location: 'Alaska', region: 'North America', level: 38, type: 'river', species: ['Chinook Salmon', 'Sockeye Salmon', 'Dolly Varden', 'Pink Salmon'] },
  { id: 'sander-baggersee', name: 'Sander Baggersee', location: 'Germany', region: 'Europe', level: 42, type: 'lake', species: ['Silver Carp', 'Wels Catfish', 'Zander', 'Bream'] },
  { id: 'cassowary-river', name: 'Cassowary Coast River', location: 'Australia', region: 'Australia', level: 44, type: 'river', species: ['Barramundi', 'Australian Bass', 'Murray Cod', 'Northern Saratoga', 'Jungle Perch', 'Tribal Cod'] },
  { id: 'dnipro-river', name: 'Dnipro River', location: 'Ukraine', region: 'Europe', level: 46, type: 'river', species: ['Wels Catfish', 'Zander', 'Asp', 'Bream'] },
  { id: 'selenge-river', name: 'Selenge River', location: 'Mongolia', region: 'Asia', level: 48, type: 'river', species: ['Taimen', 'Lenok', 'Amur Pike', 'Baikal Omul'] },
  { id: 'weeping-willow', name: 'Weeping Willow Fisheries', location: 'United Kingdom', region: 'Europe', level: 50, type: 'pond', species: ['Mirror Carp', 'Ghost Carp', 'Leather Carp', 'Wels Catfish'] },
  { id: 'blue-crab', name: 'Blue Crab Island', location: 'Mississippi', region: 'North America', level: 54, type: 'ocean', species: ['Tarpon', 'Bonefish', 'Permit', 'Red Drum'] },
  { id: 'maku-maku', name: 'Maku-Maku Lake', location: 'Peru', region: 'South America', level: 58, type: 'lake', species: ['Arapaima', 'Payara', 'Redtail Catfish', 'Peacock Bass'] },
  { id: 'marron-river', name: 'Marron River', location: 'Bolivia', region: 'South America', level: 63, type: 'river', species: ['Golden Dorado', 'Piraiba', 'Surubi', 'Redtail Catfish'] },
  { id: 'amazonian-maze', name: 'Amazonian Maze', location: 'Brazil', region: 'South America', level: 68, type: 'delta', species: ['Arowana', 'Electric Eel', 'Aimara', 'Bull Shark'] },
  { id: 'congo-river', name: 'Congo River', location: 'Congo', region: 'Africa', level: 75, type: 'river', species: ['Goliath Tigerfish', 'Nile Perch', 'Kamba Catfish', 'African Tigerfish'] },
  { id: 'cassowary-estuary', name: 'Cassowary Coast Estuary', location: 'Australia', region: 'Australia', level: 78, type: 'estuary', species: ['Queensland Grouper', 'Bull Shark', 'Threadfin Salmon', 'Bigeye Trevally', 'Black Jewfish', 'Threadfin Void'] },
  { id: 'kaiji-no-ri', name: 'Kaiji No Ri', location: 'Japan', region: 'Asia', level: 83, type: 'ocean', species: ['Bluefin Tuna', 'Yellowfin Tuna', 'Mahi-Mahi', 'Giant Trevally'] },
  { id: 'noomaa-kuda', name: 'Noomaa Kuda Atholhu', location: 'Maldives', region: 'Asia', level: 94, type: 'ocean', species: ['Sailfish', 'Swordfish', 'Wahoo', 'Dogtooth Tuna'] },
  { id: 'skarland-fjord', name: 'Skårland Fjord', location: 'Norway', region: 'Europe', level: 105, type: 'fjord', species: ['Atlantic Halibut', 'Atlantic Cod', 'Greenland Shark', 'Pollack'] },
];

const INITIAL_MARKERS = [
  { id: 'm1', waterwayId: 'cassowary-river', name: 'Mangrove Bend Drop', species: 'Barramundi', tier: 'Unique', zone: 'Freshwater River', x: 34, y: 42, bait: 'Topwater Frog / Paddle Tail', depth: '1.2m', status: 'approved', submittedBy: 'Rustic', reason: '' },
  { id: 'm2', waterwayId: 'cassowary-river', name: 'Tribal Snag Pool', species: 'Tribal Cod', tier: 'Monster', zone: 'Freshwater River', x: 24, y: 66, bait: 'Large Shiners', depth: '2.8m', status: 'approved', submittedBy: 'Rustic', reason: '' },
  { id: 'm3', waterwayId: 'cassowary-estuary', name: 'Reef Channel Buoy', species: 'Queensland Grouper', tier: 'Unique', zone: 'Saltwater Estuary', x: 71, y: 36, bait: 'Vertical Jig / Cut Bait', depth: '6.4m', status: 'approved', submittedBy: 'Hooked Mafia', reason: '' },
  { id: 'm4', waterwayId: 'cassowary-estuary', name: 'Void Tidal Eddy', species: 'Threadfin Void', tier: 'Monster', zone: 'Saltwater Estuary', x: 82, y: 61, bait: 'Heavy Swimbaits', depth: '5.1m', status: 'pending', submittedBy: 'Slegtar', reason: '' },
  { id: 'm5', waterwayId: 'lone-star', name: 'Lily Pad Cove', species: 'Largemouth Bass', tier: 'Trophy', zone: 'North Shore', x: 45, y: 35, bait: 'Texas Rig Worm', depth: '1.5m', status: 'approved', submittedBy: 'Dorris', reason: '' },
  { id: 'm6', waterwayId: 'white-moose', name: 'Deep Trench', species: 'Lake Trout', tier: 'Unique', zone: 'Central Basin', x: 55, y: 52, bait: 'Spoon 28g', depth: '14.0m', status: 'pending', submittedBy: 'Pon', reason: '' },
];

const INITIAL_TOURNAMENTS = [
  { id: 't1', title: 'Cassowary Barra Classic', kind: 'Official', waterway: 'Cassowary Coast River', status: 'Active', starts: '2026-12-30', prize: '50 BaitCoins + Rod Case', host: 'Fishing Planet HQ', players: 148, joined: false, approval: 'approved' },
  { id: 't2', title: 'Estuary Monster Hunt', kind: 'Official', waterway: 'Cassowary Coast Estuary', status: 'Upcoming', starts: '2027-01-03', prize: '30 BaitCoins + Hat', host: 'Fishing Planet HQ', players: 92, joined: false, approval: 'approved' },
  { id: 't3', title: 'Congo Tigerfish Cup', kind: 'Community', waterway: 'Congo River', status: 'Active', starts: '2026-12-30', prize: 'Bragging Rights + Club Role', host: 'Rustic / Hooked Mafia', players: 18, joined: true, approval: 'approved' },
  { id: 't4', title: 'Skårland Halibut Sprint', kind: 'Community', waterway: 'Skårland Fjord', status: 'Upcoming', starts: '2027-01-05', prize: 'Discord Nitro Gift', host: 'Ocean Odyssey Crew', players: 27, joined: false, approval: 'pending' },
];

const INITIAL_MODERATORS = [
  { id: 'mod-owner', handle: 'Rustic', role: 'Owner', canApproveMarkers: true, canDenyMarkers: true, canManageTournaments: true, canEditSite: true, bannedUsers: [] },
  { id: 'mod-1', handle: 'HookedMod', role: 'Moderator', canApproveMarkers: true, canDenyMarkers: true, canManageTournaments: true, canEditSite: false, bannedUsers: [] },
];

const DEFAULT_CUSTOMIZATION = {
  siteName: 'FP Angler Hub',
  tagline: 'Fishing Planet Maps, Marks & Tournaments',
  accent: 'emerald', // emerald | sky | amber
  requireMarkerApproval: true,
  requireTournamentApproval: true,
  showPendingOnMap: false,
  defaultUnit: 'kg',
  announcement: 'Cassowary Coast River (Lv.44) & Estuary (Lv.78) live. Submit buoys for mod review!',
};

const TIER_COLORS = {
  Common: 'bg-slate-500 text-white',
  Trophy: 'bg-amber-500 text-slate-950',
  Unique: 'bg-purple-500 text-white',
  Monster: 'bg-rose-600 text-white',
};

const ACCENT_MAP = {
  emerald: {
    btn: 'bg-emerald-500 hover:bg-emerald-400 text-slate-950',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    icon: 'text-emerald-400 bg-emerald-500/20 border-emerald-400/40',
  },
  sky: {
    btn: 'bg-sky-500 hover:bg-sky-400 text-slate-950',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    icon: 'text-sky-400 bg-sky-500/20 border-sky-400/40',
  },
  amber: {
    btn: 'bg-amber-500 hover:bg-amber-400 text-slate-950',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    icon: 'text-amber-400 bg-amber-500/20 border-amber-400/40',
  },
};

const STORAGE_KEY = 'fp_angler_hub_v4';

function TacticalMapSVG({ waterway }) {
  const { name, type } = waterway;
  return (
    <svg viewBox="0 0 1000 625" className="w-full h-full">
      <defs>
        <pattern id="grid-v4" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(148,163,184,0.12)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1000" height="625" fill="#0b1f2d" />
      {type === 'river' && (
        <>
          <path d="M0,120 C180,100 260,340 500,260 C720,190 830,430 1000,370 L1000,520 C810,560 700,310 470,390 C230,470 150,240 0,250 Z" fill="#0e7490" opacity="0.55" />
          <path d="M0,165 C180,145 260,375 500,305 C720,235 830,470 1000,415 L1000,480 C810,515 700,275 470,350 C230,425 150,205 0,210 Z" fill="#38bdf8" opacity="0.35" />
        </>
      )}
      {type === 'estuary' && (
        <>
          <path d="M0,0 L420,0 C390,150 480,260 440,390 C400,500 320,560 280,625 L0,625 Z" fill="#134e4a" opacity="0.55" />
          <path d="M1000,0 L650,0 C690,170 610,300 680,450 C720,540 760,590 790,625 L1000,625 Z" fill="#0f766e" opacity="0.45" />
          <path d="M360,0 C420,160 540,220 500,390 C470,510 560,560 620,625 L760,625 C710,500 620,380 650,210 C670,110 610,40 570,0 Z" fill="#0891b2" opacity="0.55" />
        </>
      )}
      {type === 'delta' && (
        <>
          <path d="M0,290 C220,280 350,120 560,150 C780,180 860,60 1000,90 L1000,190 C840,160 760,280 540,250 C340,220 220,370 0,380 Z" fill="#0e7490" opacity="0.55" />
          <path d="M0,360 C240,350 380,490 610,460 C800,435 880,550 1000,520 L1000,590 C850,610 770,510 580,535 C350,565 210,435 0,435 Z" fill="#0284c7" opacity="0.45" />
        </>
      )}
      {type === 'canal' && (
        <>
          <rect x="0" y="210" width="1000" height="205" fill="#0e7490" opacity="0.6" />
          <line x1="0" y1="210" x2="1000" y2="210" stroke="#94a3b8" strokeWidth="4" opacity="0.4" />
          <line x1="0" y1="415" x2="1000" y2="415" stroke="#94a3b8" strokeWidth="4" opacity="0.4" />
        </>
      )}
      {type === 'ocean' && (
        <>
          <rect width="1000" height="625" fill="#082f49" />
          <circle cx="520" cy="320" r="240" fill="#0369a1" opacity="0.25" />
          <circle cx="520" cy="320" r="150" fill="#0ea5e9" opacity="0.22" />
        </>
      )}
      {type === 'fjord' && (
        <>
          <path d="M0,0 L260,0 C310,140 240,280 340,420 C390,490 360,565 320,625 L0,625 Z" fill="#1e293b" opacity="0.85" />
          <path d="M1000,0 L710,0 C660,150 750,310 640,460 C595,525 630,580 680,625 L1000,625 Z" fill="#1e293b" opacity="0.85" />
          <rect x="280" y="0" width="440" height="625" fill="#0369a1" opacity="0.45" />
        </>
      )}
      {(type === 'lake' || type === 'alpine' || type === 'pond') && (
        <>
          <ellipse cx="500" cy="315" rx={type === 'pond' ? 240 : 340} ry={type === 'pond' ? 145 : 195} fill="#0e7490" opacity="0.55" />
          <ellipse cx="500" cy="315" rx={type === 'pond' ? 160 : 230} ry={type === 'pond' ? 95 : 130} fill="#0284c7" opacity="0.45" />
        </>
      )}
      <rect width="1000" height="625" fill="url(#grid-v4)" />
      <text x="28" y="42" fill="#cbd5e1" fontSize="18" fontFamily="monospace">
        {name.toUpperCase()} // {type.toUpperCase()} MAP
      </text>
      <text x="28" y="64" fill="#64748b" fontSize="12" fontFamily="monospace">
        Upload an in-game tablet screenshot above for exact shoreline overlay
      </text>
    </svg>
  );
}

export default function App() {
  const [tab, setTab] = useState('map');
  const [selectedWaterwayId, setSelectedWaterwayId] = useState('cassowary-river');
  const [regionFilter, setRegionFilter] = useState('All');
  const [tierFilter, setTierFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [addMode, setAddMode] = useState(false);
  const [draftCoords, setDraftCoords] = useState(null);
  const [newMarker, setNewMarker] = useState({ name: '', species: 'Barramundi', tier: 'Trophy', zone: 'Main Channel', bait: 'Spinner', depth: '2.0m', submittedBy: 'Angler' });

  // Active session role switcher for testing Owner vs Moderator vs Angler views
  const [activeStaffId, setActiveStaffId] = useState('mod-owner');

  const [config, setConfig] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return { ...DEFAULT_CUSTOMIZATION, ...(saved.config || {}) };
    } catch { return DEFAULT_CUSTOMIZATION; }
  });

  const [moderators, setModerators] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Array.isArray(saved.moderators) && saved.moderators.length ? saved.moderators : INITIAL_MODERATORS;
    } catch { return INITIAL_MODERATORS; }
  });

  const [bannedHandles, setBannedHandles] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Array.isArray(saved.bannedHandles) ? saved.bannedHandles : [];
    } catch { return []; }
  });

  const [modLogs, setModLogs] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Array.isArray(saved.modLogs) ? saved.modLogs : ['System initialized — 29 active waterways loaded.'];
    } catch { return ['System initialized — 29 active waterways loaded.']; }
  });

  const [markers, setMarkers] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Array.isArray(saved.markers) ? saved.markers : INITIAL_MARKERS;
    } catch { return INITIAL_MARKERS; }
  });

  const [customMaps, setCustomMaps] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return saved.customMaps && typeof saved.customMaps === 'object' ? saved.customMaps : {};
    } catch { return {}; }
  });

  const [showCustomMap, setShowCustomMap] = useState(true);

  const [tournaments, setTournaments] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Array.isArray(saved.tournaments) ? saved.tournaments : INITIAL_TOURNAMENTS;
    } catch { return INITIAL_TOURNAMENTS; }
  });

  const [showTourneyModal, setShowTourneyModal] = useState(false);
  const [newTourney, setNewTourney] = useState({ title: '', waterway: 'Cassowary Coast River', status: 'Active', starts: '2027-01-10', prize: 'Custom Trophy', host: '' });
  const [newModHandle, setNewModHandle] = useState('');
  const [banHandleInput, setBanHandleInput] = useState('');
  const [denyReasonInput, setDenyReasonInput] = useState({});
  const [kgInput, setKgInput] = useState('38.595');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        config, moderators, bannedHandles, modLogs, markers, customMaps, tournaments
      }));
    } catch {
      // Ignore quota errors on large screenshots
    }
  }, [config, moderators, bannedHandles, modLogs, markers, customMaps, tournaments]);

  const currentStaff = moderators.find(m => m.id === activeStaffId) || moderators[0];
  const isOwner = currentStaff?.role === 'Owner';
  const accent = ACCENT_MAP[config.accent] || ACCENT_MAP.emerald;

  const logAction = (msg) => {
    const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setModLogs(prev => [`[${stamp}] ${currentStaff?.handle || 'Staff'}: ${msg}`, ...prev.slice(0, 29)]);
  };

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
    () => markers.filter(m => {
      if (m.waterwayId !== currentWaterway.id) return false;
      if (!config.showPendingOnMap && m.status !== 'approved') return false;
      if (tierFilter !== 'All' && m.tier !== tierFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return m.name.toLowerCase().includes(q) || m.species.toLowerCase().includes(q);
      }
      return true;
    }),
    [markers, currentWaterway.id, config.showPendingOnMap, tierFilter, searchQuery]
  );

  const pendingMarkers = useMemo(() => markers.filter(m => m.status === 'pending'), [markers]);
  const pendingTournaments = useMemo(() => tournaments.filter(t => t.approval === 'pending'), [tournaments]);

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
    const submitter = (newMarker.submittedBy || 'Angler').trim();
    if (bannedHandles.some(h => h.toLowerCase() === submitter.toLowerCase())) {
      alert(`${submitter} is currently restricted/banned from submitting markers.`);
      return;
    }
    const status = config.requireMarkerApproval ? 'pending' : 'approved';
    const item = {
      id: 'm-' + Date.now(),
      waterwayId: currentWaterway.id,
      ...newMarker,
      submittedBy: submitter,
      x: draftCoords.x,
      y: draftCoords.y,
      status,
      reason: '',
    };
    setMarkers(prev => [item, ...prev]);
    logAction(`Submitted marker "${item.name}" (${status})`);
    setDraftCoords(null);
    setAddMode(false);
    setNewMarker({ name: '', species: currentWaterway.species[0] || 'Bass', tier: 'Trophy', zone: 'Main Channel', bait: 'Spinner', depth: '2.0m', submittedBy: 'Angler' });
  };

  const reviewMarker = (id, decision) => {
    const reason = (denyReasonInput[id] || '').trim();
    setMarkers(prev => prev.map(m => m.id === id ? { ...m, status: decision, reason: decision === 'denied' ? (reason || 'Rejected by moderator') : '' } : m));
    const target = markers.find(m => m.id === id);
    logAction(`${decision === 'approved' ? 'Approved' : 'Denied'} marker "${target?.name || id}"`);
  };

  const reviewTournament = (id, decision) => {
    setTournaments(prev => prev.map(t => t.id === id ? { ...t, approval: decision } : t));
    const target = tournaments.find(t => t.id === id);
    logAction(`${decision === 'approved' ? 'Approved' : 'Denied'} tournament "${target?.title || id}"`);
  };

  const handleMapUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomMaps(prev => ({ ...prev, [currentWaterway.id]: reader.result }));
      setShowCustomMap(true);
      logAction(`Uploaded custom tablet map for ${currentWaterway.name}`);
    };
    reader.readAsDataURL(file);
  };

  const addModerator = (e) => {
    e.preventDefault();
    if (!isOwner || !newModHandle.trim()) return;
    const handle = newModHandle.trim();
    setModerators(prev => [
      ...prev,
      { id: 'mod-' + Date.now(), handle, role: 'Moderator', canApproveMarkers: true, canDenyMarkers: true, canManageTournaments: true, canEditSite: false }
    ]);
    setNewModHandle('');
    logAction(`Added moderator ${handle}`);
  };

  const toggleModPerm = (id, perm) => {
    if (!isOwner) return;
    setModerators(prev => prev.map(m => m.id === id ? { ...m, [perm]: !m[perm] } : m));
  };

  const removeModerator = (id) => {
    if (!isOwner) return;
    const target = moderators.find(m => m.id === id);
    if (target?.role === 'Owner') return;
    setModerators(prev => prev.filter(m => m.id !== id));
    logAction(`Removed moderator ${target?.handle || id}`);
  };

  const addBanHandle = (e) => {
    e.preventDefault();
    const h = banHandleInput.trim();
    if (!h || bannedHandles.includes(h)) return;
    setBannedHandles(prev => [...prev, h]);
    setBanHandleInput('');
    logAction(`Restricted submitter ${h}`);
  };

  const exportConfigJSON = () => {
    const blob = new Blob([JSON.stringify({ config, moderators, bannedHandles, markers, tournaments }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fp-angler-hub-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const createTourney = (e) => {
    e.preventDefault();
    if (!newTourney.title.trim()) return;
    const approval = config.requireTournamentApproval ? 'pending' : 'approved';
    setTournaments(prev => [{
      id: 't-' + Date.now(),
      kind: 'Community',
      players: 1,
      joined: true,
      approval,
      host: newTourney.host.trim() || 'Community Angler',
      ...newTourney,
    }, ...prev]);
    logAction(`Submitted tournament "${newTourney.title}" (${approval})`);
    setShowTourneyModal(false);
    setNewTourney({ title: '', waterway: 'Cassowary Coast River', status: 'Active', starts: '2027-01-10', prize: 'Custom Trophy', host: '' });
  };

  const lbsValue = useMemo(() => {
    const n = parseFloat(kgInput);
    return Number.isFinite(n) ? (n * 2.20462262).toFixed(3) : '0.000';
  }, [kgInput]);

  const activeCustomImage = customMaps[currentWaterway.id];
  const visibleTournaments = tournaments.filter(t => t.approval === 'approved' || currentStaff?.canManageTournaments);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {config.announcement && (
        <div className="bg-slate-900 border-b border-slate-800 px-4 py-1.5 text-center text-xs text-slate-200">
          {config.announcement}
        </div>
      )}

      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${accent.icon}`}>
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold tracking-tight text-white text-base leading-none">{config.siteName}</h1>
              <p className="text-xs text-slate-400 mt-0.5">{config.tagline}</p>
            </div>
          </div>

          <nav className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            {[
              { id: 'map', label: 'Map', icon: MapPin, badge: 0 },
              { id: 'tournaments', label: 'Tournaments', icon: Trophy, badge: 0 },
              { id: 'mod', label: 'Moderation', icon: Shield, badge: pendingMarkers.length + pendingTournaments.length },
              { id: 'customize', label: 'Customize', icon: Sliders, badge: 0 },
              { id: 'guide', label: 'Guide', icon: BookOpen, badge: 0 },
            ].map(({ id, label, icon: Icon, badge }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition ${
                  tab === id ? accent.btn : 'text-slate-300 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden md:inline">{label}</span>
                {badge > 0 && (
                  <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] font-bold bg-rose-600 text-white">
                    {badge}
                  </span>
                )}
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
                    Waterways ({filteredWaterways.length}/{WATERWAYS.length})
                  </h2>
                  <select value={regionFilter} onChange={e => setRegionFilter(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1 text-xs">
                    {regions.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
                <div className="max-h-60 overflow-y-auto space-y-1 pr-1">
                  {filteredWaterways.map(w => (
                    <button
                      key={w.id}
                      onClick={() => { setSelectedWaterwayId(w.id); setDraftCoords(null); }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm flex items-center justify-between ${
                        w.id === currentWaterway.id ? `border ${accent.badge}` : 'hover:bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      <div>
                        <div className="font-medium">{w.name}</div>
                        <div className="text-[11px] text-slate-400">{w.location} • {w.type}</div>
                      </div>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300">Lv.{w.level}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-sm text-white">Markers ({visibleMarkers.length})</h3>
                  <button
                    onClick={() => { setAddMode(!addMode); setDraftCoords(null); }}
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${addMode ? 'bg-amber-500 text-slate-950' : accent.btn}`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    {addMode ? 'Cancel Pin' : 'Submit Marker'}
                  </button>
                </div>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                    <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Filter fish or spot..." className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-8 pr-2 py-1.5 text-xs" />
                  </div>
                  <select value={tierFilter} onChange={e => setTierFilter(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg px-2 py-1.5 text-xs">
                    {['All', 'Common', 'Trophy', 'Unique', 'Monster'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                  {visibleMarkers.map(m => (
                    <div key={m.id} className="bg-slate-800/70 border border-slate-700/70 rounded-xl p-2.5 flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-medium text-xs text-white">{m.name}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${TIER_COLORS[m.tier]}`}>{m.tier}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded ${m.status === 'approved' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>{m.status}</span>
                        </div>
                        <div className="text-[11px] text-emerald-300 mt-0.5">{m.species} • {m.depth}</div>
                        <div className="text-[11px] text-slate-400">{m.bait} • by {m.submittedBy}</div>
                      </div>
                      {currentStaff?.canDenyMarkers && (
                        <button onClick={() => { setMarkers(prev => prev.filter(x => x.id !== m.id)); logAction(`Deleted marker "${m.name}"`); }} className="text-slate-400 hover:text-rose-400 p-1">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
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
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${accent.badge}`}>Unlock Lv.{currentWaterway.level}</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{currentWaterway.location} • {currentWaterway.species.join(' • ')}</p>
                </div>
                <div className="flex items-center gap-2">
                  <label className="cursor-pointer flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium">
                    <Upload className="w-3.5 h-3.5 text-emerald-400" />
                    Upload Tablet Map
                    <input type="file" accept="image/*" onChange={handleMapUpload} className="hidden" />
                  </label>
                  {activeCustomImage && (
                    <>
                      <button onClick={() => setShowCustomMap(v => !v)} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-xs">
                        <Eye className="w-3.5 h-3.5" />
                        {showCustomMap ? 'SVG View' : 'Screenshot'}
                      </button>
                      <button onClick={() => setCustomMaps(prev => { const next = { ...prev }; delete next[currentWaterway.id]; return next; })} className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-300">
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {addMode && (
                <div className="bg-amber-500/15 border border-amber-400/40 rounded-xl px-4 py-2.5 text-xs text-amber-200 flex items-center justify-between">
                  <span>Click anywhere on the map to drop a marker {config.requireMarkerApproval ? '(sent to Moderation queue)' : '(auto-approved)'}.</span>
                  {draftCoords && <span className="font-mono">{draftCoords.x}%, {draftCoords.y}%</span>}
                </div>
              )}

              <div onClick={handleMapClick} className={`relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 select-none ${addMode ? 'cursor-crosshair ring-2 ring-amber-400/60' : ''}`}>
                {activeCustomImage && showCustomMap ? (
                  <img src={activeCustomImage} alt={currentWaterway.name} className="w-full h-full object-cover" />
                ) : (
                  <TacticalMapSVG waterway={currentWaterway} />
                )}
                {visibleMarkers.map(m => (
                  <button key={m.id} onClick={e => e.stopPropagation()} style={{ left: `${m.x}%`, top: `${m.y}%` }} className="group absolute -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${TIER_COLORS[m.tier]}`} />
                    <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition absolute left-1/2 -translate-x-1/2 bottom-6 whitespace-nowrap bg-slate-950/95 border border-slate-700 rounded-lg px-2.5 py-1.5 text-[11px] shadow-xl">
                      <div className="font-semibold text-white">{m.name}</div>
                      <div className="text-emerald-300">{m.species} ({m.tier})</div>
                      <div className="text-slate-400">{m.bait} • {m.depth}</div>
                    </div>
                  </button>
                ))}
                {draftCoords && <div style={{ left: `${draftCoords.x}%`, top: `${draftCoords.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-amber-400 border-2 border-slate-950 animate-ping" />}
              </div>

              {draftCoords && (
                <form onSubmit={saveMarker} className="bg-slate-900 border border-emerald-500/40 rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-6 gap-3">
                  <input required value={newMarker.name} onChange={e => setNewMarker({ ...newMarker, name: e.target.value })} placeholder="Spot name" className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input required value={newMarker.species} onChange={e => setNewMarker({ ...newMarker, species: e.target.value })} placeholder="Species" className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <select value={newMarker.tier} onChange={e => setNewMarker({ ...newMarker, tier: e.target.value })} className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm">
                    {['Common', 'Trophy', 'Unique', 'Monster'].map(t => <option key={t}>{t}</option>)}
                  </select>
                  <input value={newMarker.bait} onChange={e => setNewMarker({ ...newMarker, bait: e.target.value })} placeholder="Bait/Lure" className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <input value={newMarker.submittedBy} onChange={e => setNewMarker({ ...newMarker, submittedBy: e.target.value })} placeholder="Your handle" className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                  <button type="submit" className={`font-semibold rounded-lg px-4 py-2 text-sm ${accent.btn}`}>Submit</button>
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
                <p className="text-sm text-slate-400">Official events and approved community tournaments.</p>
              </div>
              <button onClick={() => setShowTourneyModal(true)} className={`flex items-center gap-2 font-semibold px-4 py-2 rounded-xl text-sm ${accent.btn}`}>
                <Plus className="w-4 h-4" />
                Submit Tournament
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {visibleTournaments.map(t => (
                <div key={t.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${t.kind === 'Official' ? 'bg-sky-500/20 text-sky-300' : 'bg-emerald-500/20 text-emerald-300'}`}>{t.kind}</span>
                      <span className={`text-xs px-2 py-0.5 rounded ${t.approval === 'approved' ? 'text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>{t.approval}</span>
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
                    onClick={() => setTournaments(prev => prev.map(x => x.id === t.id ? { ...x, joined: !x.joined, players: x.joined ? Math.max(0, x.players - 1) : x.players + 1 } : x))}
                    className={`w-full py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 ${t.joined ? 'bg-slate-800 text-emerald-300 border border-emerald-500/40' : accent.btn}`}
                  >
                    {t.joined && <CheckCircle2 className="w-4 h-4" />}
                    {t.joined ? 'Registered (Leave)' : 'Join Tournament'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'mod' && (
          <div className="space-y-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-semibold text-white">Active Staff View:</span>
                <select value={activeStaffId} onChange={e => setActiveStaffId(e.target.value)} className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm">
                  {moderators.map(m => <option key={m.id} value={m.id}>{m.handle} ({m.role})</option>)}
                </select>
              </div>
              <div className="text-xs text-slate-400">
                Note: Client-side role switching is for UI/workflow testing; connect Supabase/Auth before public production.
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <h2 className="font-bold text-white flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    Pending Marker Queue ({pendingMarkers.length})
                  </h2>
                  {pendingMarkers.length === 0 && <p className="text-xs text-slate-400">No markers waiting for review.</p>}
                  {pendingMarkers.map(m => (
                    <div key={m.id} className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 space-y-2">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-sm text-white">{m.name} <span className="text-xs text-emerald-300">({m.species} • {m.tier})</span></div>
                          <div className="text-xs text-slate-400">By {m.submittedBy} • Coords {m.x}%, {m.y}% • {m.bait}</div>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <input
                          value={denyReasonInput[m.id] || ''}
                          onChange={e => setDenyReasonInput(prev => ({ ...prev, [m.id]: e.target.value }))}
                          placeholder="Optional denial reason..."
                          className="flex-1 min-w-[180px] bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs"
                        />
                        {currentStaff?.canApproveMarkers && (
                          <button onClick={() => reviewMarker(m.id, 'approved')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold">
                            <Check className="w-3.5 h-3.5" /> Approve
                          </button>
                        )}
                        {currentStaff?.canDenyMarkers && (
                          <button onClick={() => reviewMarker(m.id, 'denied')} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold">
                            <Ban className="w-3.5 h-3.5" /> Deny
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-sky-400" />
                    Pending Tournaments ({pendingTournaments.length})
                  </h3>
                  {pendingTournaments.length === 0 && <p className="text-xs text-slate-400">No tournaments waiting for review.</p>}
                  {pendingTournaments.map(t => (
                    <div key={t.id} className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 flex items-center justify-between gap-3">
                      <div>
                        <div className="font-semibold text-sm text-white">{t.title}</div>
                        <div className="text-xs text-slate-400">{t.waterway} • Host: {t.host}</div>
                      </div>
                      {currentStaff?.canManageTournaments && (
                        <div className="flex gap-2">
                          <button onClick={() => reviewTournament(t.id, 'approved')} className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold">Approve</button>
                          <button onClick={() => reviewTournament(t.id, 'denied')} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold">Deny</button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <UserPlus className="w-4 h-4 text-emerald-400" />
                    Moderators & Permissions
                  </h3>
                  {isOwner ? (
                    <form onSubmit={addModerator} className="flex gap-2">
                      <input value={newModHandle} onChange={e => setNewModHandle(e.target.value)} placeholder="Add moderator handle..." className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm" />
                      <button type="submit" className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${accent.btn}`}>Add</button>
                    </form>
                  ) : (
                    <p className="text-xs text-amber-300">Switch active staff to Owner to add/remove moderators or edit permissions.</p>
                  )}
                  <div className="space-y-2">
                    {moderators.map(m => (
                      <div key={m.id} className="bg-slate-800/70 border border-slate-700 rounded-xl p-3 space-y-2">
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-semibold text-sm text-white">{m.handle}</span>
                            <span className="ml-2 text-[11px] px-2 py-0.5 rounded bg-slate-700 text-slate-200">{m.role}</span>
                          </div>
                          {isOwner && m.role !== 'Owner' && (
                            <button onClick={() => removeModerator(m.id)} className="text-slate-400 hover:text-rose-400"><Trash2 className="w-4 h-4" /></button>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2 text-[11px]">
                          {[
                            ['canApproveMarkers', 'Approve Markers'],
                            ['canDenyMarkers', 'Deny Markers'],
                            ['canManageTournaments', 'Tournaments'],
                            ['canEditSite', 'Site Settings'],
                          ].map(([key, label]) => (
                            <button
                              key={key}
                              disabled={!isOwner || m.role === 'Owner'}
                              onClick={() => toggleModPerm(m.id, key)}
                              className={`px-2 py-0.5 rounded border ${m[key] ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900 text-slate-400 border-slate-700'}`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-400" />
                    Restricted Submitters ({bannedHandles.length})
                  </h3>
                  <form onSubmit={addBanHandle} className="flex gap-2">
                    <input value={banHandleInput} onChange={e => setBanHandleInput(e.target.value)} placeholder="Handle to restrict..." className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm" />
                    <button type="submit" className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold">Restrict</button>
                  </form>
                  <div className="flex flex-wrap gap-1.5">
                    {bannedHandles.map(h => (
                      <span key={h} className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-rose-950/70 border border-rose-800 text-xs text-rose-200">
                        {h}
                        <button onClick={() => setBannedHandles(prev => prev.filter(x => x !== h))}><X className="w-3 h-3" /></button>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-2">
                  <h3 className="font-bold text-white text-sm">Moderation Audit Log</h3>
                  <div className="max-h-40 overflow-y-auto space-y-1 text-xs font-mono text-slate-300">
                    {modLogs.map((entry, idx) => <div key={idx} className="bg-slate-950/70 px-2.5 py-1.5 rounded">{entry}</div>)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'customize' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-emerald-400" />
                Live Site Customization
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Site Title</label>
                  <input value={config.siteName} onChange={e => setConfig({ ...config, siteName: e.target.value })} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Tagline</label>
                  <input value={config.tagline} onChange={e => setConfig({ ...config, tagline: e.target.value })} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Announcement Banner</label>
                  <input value={config.announcement} onChange={e => setConfig({ ...config, announcement: e.target.value })} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">Accent Theme</label>
                  <div className="flex gap-2">
                    {['emerald', 'sky', 'amber'].map(color => (
                      <button key={color} onClick={() => setConfig({ ...config, accent: color })} className={`px-4 py-2 rounded-lg text-xs font-semibold capitalize border ${config.accent === color ? 'border-white bg-slate-700' : 'border-slate-700 bg-slate-800'}`}>
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <h3 className="text-lg font-bold text-white">Workflow & Backup Controls</h3>
              {[
                ['requireMarkerApproval', 'Require moderator approval before markers go live on the map'],
                ['requireTournamentApproval', 'Require moderator approval for new community tournaments'],
                ['showPendingOnMap', 'Show pending markers on the map canvas for staff preview'],
              ].map(([key, label]) => (
                <label key={key} className="flex items-center justify-between gap-3 bg-slate-800/60 p-3 rounded-xl text-sm cursor-pointer">
                  <span>{label}</span>
                  <input type="checkbox" checked={Boolean(config[key])} onChange={e => setConfig({ ...config, [key]: e.target.checked })} className="w-4 h-4 accent-emerald-500" />
                </label>
              ))}
              <div className="flex flex-wrap gap-3 pt-2">
                <button onClick={exportConfigJSON} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold ${accent.btn}`}>
                  <Download className="w-4 h-4" /> Export Config & Data JSON
                </button>
                <button onClick={() => { localStorage.removeItem(STORAGE_KEY); window.location.reload(); }} className="px-4 py-2 rounded-xl text-sm bg-slate-800 hover:bg-rose-950 text-rose-300 border border-slate-700">
                  Reset All Saved Data
                </button>
              </div>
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
                <li className="bg-slate-800/60 rounded-xl p-3"><strong className="text-white">Match Leader & Line Rating:</strong> Align leaders with apex predators so bite-offs do not ruin tournament streaks.</li>
                <li className="bg-slate-800/60 rounded-xl p-3"><strong className="text-white">Tidal & Barometric Windows:</strong> Shift from shallow flats to deeper channels when pressure drops or tide flow peaks.</li>
                <li className="bg-slate-800/60 rounded-xl p-3"><strong className="text-white">Marker Buoys from Keepnet:</strong> Drop a buoy on every Unique or Monster catch to farm repeatable peak hours.</li>
              </ul>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-3">
              <h3 className="font-bold text-white flex items-center gap-2"><Scale className="w-4 h-4 text-emerald-400" /> Catch Weight Converter</h3>
              <input type="number" step="0.001" value={kgInput} onChange={e => setKgInput(e.target.value)} className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm font-mono" />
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
              <h3 className="font-bold text-white flex items-center gap-2"><Shield className="w-4 h-4 text-emerald-400" /> Submit Community Tournament</h3>
              <button type="button" onClick={() => setShowTourneyModal(false)} className="text-slate-400 hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <input required value={newTourney.title} onChange={e => setNewTourney({ ...newTourney, title: e.target.value })} placeholder="Tournament name" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
            <select value={newTourney.waterway} onChange={e => setNewTourney({ ...newTourney, waterway: e.target.value })} className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm">
              {WATERWAYS.map(w => <option key={w.id} value={w.name}>{w.name}</option>)}
            </select>
            <input value={newTourney.host} onChange={e => setNewTourney({ ...newTourney, host: e.target.value })} placeholder="Host name or club" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
            <input value={newTourney.prize} onChange={e => setNewTourney({ ...newTourney, prize: e.target.value })} placeholder="Prize pool" className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm" />
            <button type="submit" className={`w-full font-semibold py-2 rounded-xl text-sm ${accent.btn}`}>Submit for Review</button>
          </form>
        </div>
      )}
    </div>
  );
}
