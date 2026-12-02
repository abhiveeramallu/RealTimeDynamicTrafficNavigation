import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudRain,
  Compass,
  Cpu,
  FileText,
  GitBranch,
  MapPin,
  Navigation,
  RotateCcw,
  ShieldAlert,
  TrendingDown,
} from 'lucide-react';

/**
 * ResQRoute – Real-Time Intelligent Emergency Navigation (Review 1 Prototype)
 * Aesthetic: Warm Civic / Swiss Editorial (Calm, Spacious, Trustworthy)
 * Viewport: 1440x900 Desktop Prototype — Crisp SVG vectors for Figma import (html.to.design)
 * Note: All telemetry, ETA, and attention weight values are illustrative simulation data for Review 1.
 */

const PALETTE = {
  canvas: '#F6F5F0',      // Warm Alabaster / Stone
  sidebar: '#EFECE6',     // Soft Parchment
  sidebarBorder: '#E2DFD7',
  card: '#FFFFFF',        // Pure Crisp White
  cardBorder: '#E6E3DB',
  ink: '#1C1E21',         // Deep Charcoal
  muted: '#64686D',       // Muted Warm Slate
  accent: '#2B4C59',      // Deep Slate Teal (Primary Action)
  sage: '#2E7D5B',        // Muted Forest Sage (Safe Route / Success)
  sageSoft: '#EAF3EE',
  ochre: '#C58B2A',       // Warm Ochre (Warning / Moderate)
  ochreSoft: '#FBF4E7',
  terracotta: '#C84B31',  // Muted Terracotta Red (Critical / Blocked)
  terracottaSoft: '#FBECE9',
  mapBg: '#EAE7DF',       // Soft Warm-Gray Street Map
  mapBlock: '#E1DDD3',
  mapRoad: '#FFFFFF',
  mapRoadOutline: '#D5D1C7',
};

const SCREENS = [
  { id: 1, code: '01', label: 'Overview', title: 'Command Center Overview', icon: Compass },
  { id: 2, code: '02', label: 'Live Navigation', title: 'Live Navigation · Crystallized Baseline', icon: Navigation },
  { id: 3, code: '03', label: 'Incident Center', title: 'Incident Center · Event Simulator', icon: AlertTriangle },
  { id: 4, code: '04', label: 'Fluid Intelligence', title: 'Fluid Intelligence · Attention Analysis', icon: Cpu },
  { id: 5, code: '05', label: 'Route Adaptation', title: 'Dynamic Route Adaptation', icon: GitBranch },
  { id: 6, code: '06', label: 'AI Explainability', title: 'Explainable AI · Decision Report', icon: FileText },
];

const INCIDENT_CARDS = [
  {
    id: 'accident',
    title: 'Road Accident',
    severity: 'Critical',
    road: 'Main Road · R12',
    shortPin: 'Blocked · R12',
    desc: 'Major collision & lane blockage halting northbound flow.',
    tone: PALETTE.terracotta,
    bg: PALETTE.terracottaSoft,
    coords: { x: 410, y: 245 },
    alertText: 'Critical Incident: Major accident on Main Road (R12) · Route recalculation required.',
    eventLog: [
      { time: '10:32:01', event: 'Collision & blockage detected on Main Road (R12)', status: 'Critical', tone: PALETTE.terracotta },
      { time: '10:32:02', event: 'Edge R12 cost set to unavailable (∞)', status: 'Applied', tone: PALETTE.ochre },
      { time: '10:32:03', event: 'A* shortest-path detour queued for AMB-104', status: 'Ready', tone: PALETTE.accent },
    ],
  },
  {
    id: 'rain',
    title: 'Heavy Rainfall',
    severity: 'Moderate',
    road: 'East Zone · R15',
    shortPin: 'Rain · R15',
    desc: 'Reduced visibility and wet pavement lowering average speeds.',
    tone: PALETTE.ochre,
    bg: PALETTE.ochreSoft,
    coords: { x: 572, y: 315 },
    alertText: 'Weather Alert: Heavy rainfall detected in East Zone (R15) · Edge travel times adjusted.',
    eventLog: [
      { time: '10:32:01', event: 'Heavy rainfall telemetry received in East Zone (R15)', status: 'Moderate', tone: PALETTE.ochre },
      { time: '10:32:02', event: 'Wet-surface delay multiplier (+18%) applied to R15', status: 'Applied', tone: PALETTE.ochre },
      { time: '10:32:03', event: 'Corridor travel time re-evaluated for AMB-104', status: 'Active', tone: PALETTE.accent },
    ],
  },
  {
    id: 'closure',
    title: 'Road Closure',
    severity: 'High Impact',
    road: 'Central Junction · R18',
    shortPin: 'Closed · R18',
    desc: 'Temporary municipal construction blocking direct hospital access.',
    tone: PALETTE.terracotta,
    bg: PALETTE.terracottaSoft,
    coords: { x: 572, y: 245 },
    alertText: 'High Impact: Road closure at Central Junction (R18) · Detour computation required.',
    eventLog: [
      { time: '10:32:01', event: 'Municipal road closure flagged at Central Junction (R18)', status: 'High Impact', tone: PALETTE.terracotta },
      { time: '10:32:02', event: 'Direct hospital connector R18 marked impassable', status: 'Applied', tone: PALETTE.ochre },
      { time: '10:32:03', event: 'Alternative Ring Road (R21) detour computed', status: 'Ready', tone: PALETTE.accent },
    ],
  },
];

const OVERVIEW_INCIDENTS = [
  {
    incidentId: 'accident',
    title: 'Accident – Main Road',
    road: 'R12 · 10:31 AM',
    sev: 'Critical',
    tone: PALETTE.terracotta,
    bg: PALETTE.terracottaSoft,
  },
  {
    incidentId: 'rain',
    title: 'Heavy rain – East Zone',
    road: 'R15 · 10:24 AM',
    sev: 'Moderate',
    tone: PALETTE.ochre,
    bg: PALETTE.ochreSoft,
  },
  {
    incidentId: 'closure',
    title: 'Road closure – Central Jct',
    road: 'R18 · 10:15 AM',
    sev: 'High Impact',
    tone: PALETTE.terracotta,
    bg: PALETTE.terracottaSoft,
  },
];

const ATTENTION_FEATURES = [
  {
    key: 'blockage',
    label: 'Road Blockage',
    weight: 55,
    impact: 'Edge R12 Unavailable (∞)',
    detail: 'Primary disruption signal. Removes blocked Main Road segment from feasible A* search space.',
    tone: PALETTE.terracotta,
  },
  {
    key: 'rain',
    label: 'Rain Intensity',
    weight: 25,
    impact: '+18% travel time',
    detail: 'Applies wet-surface friction penalty across exposed arterial corridors.',
    tone: PALETTE.ochre,
  },
  {
    key: 'congestion',
    label: 'Traffic Congestion',
    weight: 15,
    impact: '+12% travel time',
    detail: 'Accounts for spillover queue buildup on adjacent Central Junction nodes.',
    tone: '#7A6C5D',
  },
  {
    key: 'proximity',
    label: 'Ambulance Proximity',
    weight: 5,
    impact: 'Priority corridor constraint',
    detail: 'Favors wider multi-lane arterials (Ring Road R21) for safer emergency overtaking.',
    tone: PALETTE.sage,
  },
];

const HEATMAP_ROWS = [
  { road: 'R12 · Main Rd', key: 'blockage', scores: [0.55, 0.25, 0.15, 0.05] },
  { road: 'R18 · Central Jct', key: 'congestion', scores: [0.38, 0.24, 0.28, 0.10] },
  { road: 'R15 · East Zone', key: 'rain', scores: [0.12, 0.44, 0.26, 0.18] },
  { road: 'R21 · Ring Rd', key: 'proximity', scores: [0.04, 0.14, 0.12, 0.70] },
];

const REASONING_STEPS = [
  'Accident detected on Main Road (R12).',
  'Blockage raised edge cost to unavailable (∞).',
  'Attention model prioritized blockage signal at 55%.',
  'NetworkX selected Ring Road (R21) detour.',
  'New ETA 9 min saves 3 min over blocked corridor.',
];

function SurfaceCard({ children, className = '', style = {} }) {
  return (
    <div
      className={`rounded-[14px] ${className}`}
      style={{
        backgroundColor: PALETTE.card,
        border: `1px solid ${PALETTE.cardBorder}`,
        boxShadow: '0 2px 8px rgba(28, 30, 33, 0.03)',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function AttentionProgressBar({ label, weight, tone }) {
  return (
    <div>
      <div className="flex justify-between text-xs font-semibold mb-1.5">
        <span>{label}</span>
        <span className="font-mono" style={{ color: tone }}>
          {weight}%
        </span>
      </div>
      <div className="w-full h-2 rounded-full bg-[#EAE7DF] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${weight}%`, backgroundColor: tone }}
        />
      </div>
    </div>
  );
}

/**
 * Calm, editorial SVG Street Map of Vellore
 * Clean white roads on warm-gray canvas (#EAE7DF), subtle outlines, crisp typography.
 */
function VelloreEditorialMap({
  mode = 'overview', // 'overview' | 'live' | 'incident' | 'before' | 'after' | 'mini'
  activeIncident = null,
}) {
  const isBlocked = mode === 'incident' || mode === 'after' || mode === 'mini';
  const showAdapted = mode === 'after' || mode === 'mini';
  const showLiveBaseline = mode === 'live' || mode === 'before';
  const pinCoords = activeIncident ? activeIncident.coords : { x: 410, y: 245 };
  const pinTone = activeIncident ? activeIncident.tone : PALETTE.terracotta;
  const pinLabel =
    mode === 'after' || mode === 'mini'
      ? activeIncident?.shortPin || 'Blocked · R12'
      : activeIncident
      ? activeIncident.title
      : 'Accident · R12';

  return (
    <div
      className="relative w-full h-full rounded-[14px] overflow-hidden select-none"
      style={{
        backgroundColor: PALETTE.mapBg,
        border: `1px solid ${PALETTE.cardBorder}`,
      }}
    >
      <svg
        viewBox="0 0 860 520"
        className="w-full h-full object-cover"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Vellore emergency corridor road network map"
      >
        {/* Subtle Palar River Band */}
        <path
          d="M -20 82 Q 250 112, 470 74 T 890 92 L 890 122 Q 470 104, 250 142 T -20 112 Z"
          fill="#DDE4E6"
        />
        <text x="95" y="108" fill="#7D939B" fontSize="10" fontWeight="600" letterSpacing="2.2">
          PALAR RIVER
        </text>

        {/* Soft City Blocks */}
        <g fill={PALETTE.mapBlock} stroke="#DAD6CB" strokeWidth="1">
          <rect x="65" y="160" width="138" height="68" rx="8" />
          <rect x="242" y="160" width="148" height="68" rx="8" />
          <rect x="430" y="160" width="122" height="68" rx="8" />
          <rect x="592" y="160" width="186" height="68" rx="8" />

          <rect x="65" y="268" width="138" height="92" rx="8" />
          <rect x="242" y="268" width="148" height="92" rx="8" />
          <rect x="430" y="268" width="122" height="92" rx="8" />
          <rect x="592" y="268" width="186" height="92" rx="8" />

          <rect x="135" y="400" width="215" height="72" rx="8" />
          <rect x="395" y="400" width="295" height="72" rx="8" />
        </g>

        {/* Quiet Sector Labels */}
        <g fill="#8C8980" fontSize="9.5" fontWeight="600" letterSpacing="0.8">
          <text x="82" y="184">KATPADI SECTOR</text>
          <text x="260" y="184">GANDHI NAGAR</text>
          <text x="446" y="184">OFFICERS LINE</text>
          <text x="610" y="184">CMC MEDICAL CAMPUS</text>
          <text x="82" y="294">VELLORE FORT</text>
          <text x="260" y="294">OLD TOWN</text>
          <text x="446" y="294">EAST ZONE</text>
          <text x="415" y="428">SOUTH RING CORRIDOR</text>
        </g>

        {/* Road Outlines (Casing) */}
        <g
          stroke={PALETTE.mapRoadOutline}
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d="M 45 245 L 815 245" />
          <path d="M 45 380 L 815 380" />
          <path d="M 222 140 L 222 480" />
          <path d="M 410 140 L 410 480" />
          <path d="M 572 140 L 572 480" />
          <path d="M 730 140 L 730 480" />
          <path d="M 572 315 L 730 315" />
        </g>

        {/* Crisp White Road Surfaces */}
        <g
          stroke={PALETTE.mapRoad}
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        >
          <path d="M 45 245 L 815 245" />
          <path d="M 45 380 L 815 380" />
          <path d="M 222 140 L 222 480" />
          <path d="M 410 140 L 410 480" />
          <path d="M 572 140 L 572 480" />
          <path d="M 730 140 L 730 480" />
          <path d="M 572 315 L 730 315" />
        </g>

        {/* Road Identifiers */}
        <g fill="#64686D" fontSize="9.5" fontFamily="monospace" fontWeight="600">
          <text x="275" y="234">MAIN ROAD · R12</text>
          <text x="458" y="234">CENTRAL JCT · R18</text>
          <text x="615" y="234">HOSPITAL RD</text>
          <text x="355" y="370">RING ROAD · R21</text>
          <text x="582" y="346">EAST JCT · R15</text>
        </g>

        {/* Soft Alternative Route Hint in Live Mode */}
        {mode === 'live' && (
          <path
            d="M 155 245 L 222 245 L 222 380 L 572 380 L 572 315 L 730 315 L 730 200"
            fill="none"
            stroke="#B8C2C7"
            strokeWidth="4"
            strokeDasharray="6 6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}

        {/* Overview Mode: Subtle Traffic Tinting & Secondary Fleet Unit */}
        {mode === 'overview' && (
          <g>
            <path
              d="M 410 245 L 572 245"
              stroke={PALETTE.ochre}
              strokeWidth="4.5"
              strokeLinecap="round"
              opacity="0.8"
            />
            <path d="M 155 245 L 410 245" stroke={PALETTE.sage} strokeWidth="4.5" strokeLinecap="round" />
            <path
              d="M 572 245 L 730 245 L 730 200"
              stroke={PALETTE.sage}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <g transform="translate(572, 380)">
              <circle r="9" fill="#FFFFFF" stroke={PALETTE.accent} strokeWidth="2.5" />
              <circle r="3" fill={PALETTE.accent} />
              <g transform="translate(-30, 14)">
                <rect width="60" height="18" rx="5" fill="#FFFFFF" stroke={PALETTE.cardBorder} />
                <text x="30" y="12" textAnchor="middle" fill={PALETTE.ink} fontSize="9" fontWeight="600">
                  AMB-107
                </text>
              </g>
            </g>
          </g>
        )}

        {/* Original Route: Main Road (R12) -> Central Junction (R18) -> Hospital Road */}
        {(showLiveBaseline || isBlocked) && (
          <g style={{ transition: 'all 0.35s ease' }}>
            <path
              d="M 155 245 L 410 245 L 572 245 L 730 245 L 730 200"
              fill="none"
              stroke={isBlocked ? PALETTE.terracotta : PALETTE.sage}
              strokeWidth={isBlocked ? '4.5' : '5.5'}
              strokeDasharray={isBlocked ? '8 7' : 'none'}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {showLiveBaseline && (
              <g fill="#FFFFFF">
                <polygon points="300,245 292,241 292,249" />
                <polygon points="495,245 487,241 487,249" />
                <polygon points="655,245 647,241 647,249" />
              </g>
            )}
          </g>
        )}

        {/* Adapted Route: Ring Road (R21) -> East Junction -> CMC Hospital */}
        {showAdapted && (
          <g style={{ transition: 'all 0.35s ease' }}>
            <path
              d="M 155 245 L 222 245 L 222 380 L 572 380 L 572 315 L 730 315 L 730 200"
              fill="none"
              stroke={PALETTE.sage}
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g fill="#FFFFFF">
              <polygon points="222,320 218,312 226,312" />
              <polygon points="415,380 407,376 407,384" />
              <polygon points="655,315 647,311 647,319" />
            </g>
            {mode !== 'mini' && (
              <g transform="translate(310, 392)">
                <rect width="175" height="24" rx="7" fill={PALETTE.sage} />
                <text x="87.5" y="15.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600">
                  Adapted: Ring Rd (R21) · 9 min
                </text>
              </g>
            )}
          </g>
        )}

        {/* Clean Intersection Nodes */}
        {[
          { x: 222, y: 245 },
          { x: 410, y: 245 },
          { x: 572, y: 245 },
          { x: 222, y: 380 },
          { x: 572, y: 380 },
        ].map((pt, i) => (
          <circle key={i} cx={pt.x} cy={pt.y} r="4" fill="#FFFFFF" stroke="#9CA3AF" strokeWidth="1.5" />
        ))}

        {/* Incident Marker */}
        {(isBlocked || mode === 'overview') && (
          <g transform={`translate(${pinCoords.x}, ${pinCoords.y})`}>
            <circle r="18" fill={pinTone} opacity="0.16" />
            <circle r="10" fill={pinTone} stroke="#FFFFFF" strokeWidth="2.5" />
            <text x="0" y="3.5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
              !
            </text>
            <g transform="translate(-52, -32)">
              <rect width="104" height="20" rx="6" fill={pinTone} />
              <text x="52" y="13" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600">
                {pinLabel}
              </text>
            </g>
          </g>
        )}

        {/* Origin: Emergency Base + Ambulance AMB-104 Marker */}
        <g transform="translate(155, 245)">
          <circle r="18" fill={PALETTE.accent} opacity="0.15" />
          <circle r="11" fill={PALETTE.accent} stroke="#FFFFFF" strokeWidth="2.5" />
          <text x="0" y="3.5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">
            +
          </text>
          <g transform="translate(-36, -32)">
            <rect width="72" height="20" rx="6" fill={PALETTE.ink} />
            <text x="36" y="13" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontWeight="600">
              AMB-104
            </text>
          </g>
          {mode !== 'mini' && (
            <g transform="translate(-48, 16)">
              <rect width="96" height="17" rx="5" fill="#FFFFFF" stroke={PALETTE.cardBorder} />
              <text x="48" y="11.5" textAnchor="middle" fill={PALETTE.muted} fontSize="8.5" fontWeight="600">
                EMERGENCY BASE
              </text>
            </g>
          )}
        </g>

        {/* Destination: CMC Hospital Marker */}
        <g transform="translate(730, 195)">
          <rect
            x="-13"
            y="-13"
            width="26"
            height="26"
            rx="7"
            fill="#FFFFFF"
            stroke={PALETTE.terracotta}
            strokeWidth="2.5"
          />
          <text x="0" y="5" textAnchor="middle" fill={PALETTE.terracotta} fontSize="13" fontWeight="800">
            H
          </text>
          <g transform="translate(-54, -36)">
            <rect width="108" height="20" rx="6" fill="#FFFFFF" stroke={PALETTE.cardBorder} />
            <text x="54" y="13" textAnchor="middle" fill={PALETTE.ink} fontSize="9.5" fontWeight="700">
              CMC HOSPITAL
            </text>
          </g>
        </g>
      </svg>

      {/* Clean Floating Map Legend */}
      {mode !== 'mini' && (
        <div
          className="absolute bottom-3.5 left-3.5 px-3.5 py-2 rounded-[10px] flex items-center gap-4 text-[11px] font-medium shadow-sm"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.94)',
            border: `1px solid ${PALETTE.cardBorder}`,
            color: PALETTE.ink,
          }}
        >
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PALETTE.accent }} />
            AMB-104
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PALETTE.sage }} />
            Active Route
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PALETTE.ochre }} />
            Moderate
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PALETTE.terracotta }} />
            Blocked / Incident
          </span>
        </div>
      )}
    </div>
  );
}

export default function ResQRoute() {
  const [activeScreen, setActiveScreen] = useState(1);
  const [showHistorical, setShowHistorical] = useState(true);
  const [selectedIncident, setSelectedIncident] = useState(INCIDENT_CARDS[0]);
  const [incidentTriggered, setIncidentTriggered] = useState(true);
  const [selectedFeatureKey, setSelectedFeatureKey] = useState('blockage');
  const [routeToggle, setRouteToggle] = useState('after'); // 'before' | 'after'

  const currentScreenMeta = SCREENS.find((s) => s.id === activeScreen) || SCREENS[0];
  const activeFeatureObj =
    ATTENTION_FEATURES.find((f) => f.key === selectedFeatureKey) || ATTENTION_FEATURES[0];

  const handleTriggerIncident = (card) => {
    setSelectedIncident(card);
    setIncidentTriggered(true);
  };

  const handleOpenIncidentFromOverview = (incidentId) => {
    const match = INCIDENT_CARDS.find((c) => c.id === incidentId);
    if (match) {
      setSelectedIncident(match);
      setIncidentTriggered(true);
    }
    setActiveScreen(3);
  };

  const handleRestartDemo = () => {
    setSelectedIncident(INCIDENT_CARDS[0]);
    setIncidentTriggered(true);
    setSelectedFeatureKey('blockage');
    setRouteToggle('after');
    setActiveScreen(1);
  };

  return (
    <div
      className="min-h-[900px] min-h-screen w-full flex antialiased overflow-x-hidden"
      style={{
        backgroundColor: PALETTE.canvas,
        color: PALETTE.ink,
        fontFamily: "'Inter', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      {/* SLIM LEFT SIDEBAR (220px) */}
      <aside
        className="w-[220px] shrink-0 flex flex-col justify-between px-4 py-5"
        style={{
          backgroundColor: PALETTE.sidebar,
          borderRight: `1px solid ${PALETTE.sidebarBorder}`,
        }}
      >
        <div>
          {/* ResQRoute Wordmark */}
          <div className="flex items-center gap-2.5 px-2 mb-7">
            <div
              className="w-8 h-8 rounded-[9px] flex items-center justify-center"
              style={{ backgroundColor: PALETTE.accent }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="6.5" y="2" width="3" height="12" rx="1" fill="#FFFFFF" />
                <rect x="2" y="6.5" width="12" height="3" rx="1" fill="#FFFFFF" />
              </svg>
            </div>
            <div>
              <div className="text-[15px] font-semibold tracking-tight leading-none">
                ResQRoute
              </div>
              <div className="text-[11px] mt-1" style={{ color: PALETTE.muted }}>
                Review 1 Prototype
              </div>
            </div>
          </div>

          {/* 6 Calm Navigation Items */}
          <nav className="space-y-1" aria-label="Prototype screens">
            {SCREENS.map((item) => {
              const Icon = item.icon;
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveScreen(item.id)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-[10px] text-[13px] transition-all"
                  style={{
                    backgroundColor: isActive ? PALETTE.card : 'transparent',
                    color: isActive ? PALETTE.ink : PALETTE.muted,
                    fontWeight: isActive ? 600 : 500,
                    boxShadow: isActive ? '0 1px 2px rgba(28,30,33,0.05)' : 'none',
                    border: isActive ? `1px solid ${PALETTE.cardBorder}` : '1px solid transparent',
                  }}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" style={{ color: isActive ? PALETTE.accent : '#8A8E94' }} />
                    <span>{item.label}</span>
                  </span>
                  <span className="text-[11px] font-mono" style={{ color: isActive ? PALETTE.accent : '#9A9EA4' }}>
                    {item.code}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Quiet Bottom Status Pill */}
        <div
          className="px-3 py-2.5 rounded-[10px] flex items-center gap-2 text-[12px]"
          style={{
            backgroundColor: PALETTE.card,
            border: `1px solid ${PALETTE.cardBorder}`,
            color: PALETTE.muted,
          }}
        >
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: PALETTE.sage }} />
          <span className="font-medium truncate">Simulation Online · Vellore</span>
        </div>
      </aside>

      {/* RIGHT WORKSPACE: TOP BAR (64px) + MAIN CANVAS */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* CLEAN TOP BAR (64px) */}
        <header
          className="h-[64px] px-7 flex items-center justify-between shrink-0"
          style={{
            backgroundColor: PALETTE.canvas,
            borderBottom: `1px solid ${PALETTE.cardBorder}`,
          }}
        >
          <div className="flex items-center gap-3">
            <span
              className="text-xs font-mono px-2 py-0.5 rounded-md"
              style={{
                backgroundColor: PALETTE.sidebar,
                color: PALETTE.accent,
                fontWeight: 600,
              }}
            >
              {currentScreenMeta.code}
            </span>
            <h1 className="text-[16px] font-semibold tracking-tight">{currentScreenMeta.title}</h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Subtle Telemetry & Context Pill */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
              style={{
                backgroundColor: PALETTE.card,
                border: `1px solid ${PALETTE.cardBorder}`,
                color: PALETTE.muted,
              }}
            >
              <MapPin className="w-3.5 h-3.5" style={{ color: PALETTE.accent }} />
              <span>Vellore, TN</span>
              <span className="opacity-40">·</span>
              <Activity className="w-3.5 h-3.5" style={{ color: PALETTE.sage }} />
              <span style={{ color: PALETTE.ink }} className="font-semibold">
                AMB-104
              </span>
            </div>

            {/* Prev / Next Step Buttons */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setActiveScreen((s) => Math.max(1, s - 1))}
                disabled={activeScreen === 1}
                className="px-3 py-1.5 rounded-[9px] text-xs font-medium flex items-center gap-1 transition disabled:opacity-40"
                style={{
                  backgroundColor: PALETTE.card,
                  border: `1px solid ${PALETTE.cardBorder}`,
                  color: PALETTE.ink,
                }}
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Prev
              </button>
              <button
                onClick={() => setActiveScreen((s) => Math.min(6, s + 1))}
                disabled={activeScreen === 6}
                className="px-3 py-1.5 rounded-[9px] text-xs font-medium flex items-center gap-1 transition disabled:opacity-40"
                style={{
                  backgroundColor: PALETTE.accent,
                  color: '#FFFFFF',
                }}
              >
                Next Step
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </header>

        {/* MAIN VIEWPORT CONTENT */}
        <main className="flex-1 p-7 overflow-y-auto">
          {/* =============================================================== */}
          {/* SCREEN 01 · OVERVIEW (COMMAND CENTER)                           */}
          {/* =============================================================== */}
          {activeScreen === 1 && (
            <div className="max-w-[1220px] mx-auto flex flex-col gap-6">
              {/* 4 Airy KPI Cards */}
              <div className="grid grid-cols-4 gap-5">
                {[
                  { label: 'Active Ambulances', value: '08', sub: '6 available · 2 en route' },
                  {
                    label: 'Active Incidents',
                    value: '03',
                    sub: '1 critical · Main Road R12',
                    highlight: PALETTE.terracotta,
                  },
                  { label: 'Avg Response Time', value: '08:42', sub: 'Illustrative minutes:seconds' },
                  { label: 'Routes Optimized', value: '24', sub: "Today's simulation count" },
                ].map((kpi) => (
                  <SurfaceCard key={kpi.label} className="p-6">
                    <div className="text-xs font-medium" style={{ color: PALETTE.muted }}>
                      {kpi.label}
                    </div>
                    <div
                      className="text-[30px] font-semibold tracking-tight mt-2 leading-none"
                      style={{ color: kpi.highlight || PALETTE.ink }}
                    >
                      {kpi.value}
                    </div>
                    <div className="text-xs mt-2.5" style={{ color: PALETTE.muted }}>
                      {kpi.sub}
                    </div>
                  </SurfaceCard>
                ))}
              </div>

              {/* Map + Right Incident Panel */}
              <div className="grid grid-cols-12 gap-6 min-h-[470px]">
                <div className="col-span-8">
                  <VelloreEditorialMap mode="overview" />
                </div>

                <SurfaceCard className="col-span-4 p-6 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-sm font-semibold">Active City Incidents</h2>
                      <span
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: PALETTE.terracottaSoft,
                          color: PALETTE.terracotta,
                        }}
                      >
                        3 Reported
                      </span>
                    </div>

                    <div className="space-y-3">
                      {OVERVIEW_INCIDENTS.map((inc) => (
                        <button
                          key={inc.incidentId}
                          type="button"
                          onClick={() => handleOpenIncidentFromOverview(inc.incidentId)}
                          className="w-full text-left p-3.5 rounded-[12px] cursor-pointer transition hover:border-slate-300"
                          style={{
                            backgroundColor: PALETTE.canvas,
                            border: `1px solid ${PALETTE.cardBorder}`,
                          }}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-semibold">{inc.title}</span>
                            <span
                              className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: inc.bg, color: inc.tone }}
                            >
                              {inc.sev}
                            </span>
                          </div>
                          <div className="text-xs font-mono mt-1" style={{ color: PALETTE.muted }}>
                            {inc.road}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveScreen(2)}
                    className="w-full mt-6 py-3 px-4 rounded-[11px] text-[13px] font-semibold text-white flex items-center justify-center gap-2 transition hover:opacity-95"
                    style={{ backgroundColor: PALETTE.accent }}
                  >
                    <span>Open AMB-104 Navigation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </SurfaceCard>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SCREEN 02 · LIVE NAVIGATION (CRYSTALLIZED BASELINE)             */}
          {/* =============================================================== */}
          {activeScreen === 2 && (
            <div className="max-w-[1220px] mx-auto grid grid-cols-12 gap-6 min-h-[580px]">
              <div className="col-span-8">
                <VelloreEditorialMap mode="live" />
              </div>

              <SurfaceCard className="col-span-4 p-6 flex flex-col justify-between">
                <div className="space-y-5">
                  {/* Header & Vehicle */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-medium" style={{ color: PALETTE.muted }}>
                        Active Emergency Unit
                      </div>
                      <div className="text-base font-semibold mt-0.5">AMB-104</div>
                      <div className="text-xs mt-0.5" style={{ color: PALETTE.muted }}>
                        Emergency Base → CMC Emergency Hospital
                      </div>
                    </div>
                    <span
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: PALETTE.sageSoft, color: PALETTE.sage }}
                    >
                      En Route
                    </span>
                  </div>

                  {/* ETA & Distance */}
                  <div className="grid grid-cols-2 gap-3">
                    <div
                      className="p-4 rounded-[12px]"
                      style={{
                        backgroundColor: PALETTE.canvas,
                        border: `1px solid ${PALETTE.cardBorder}`,
                      }}
                    >
                      <div className="text-xs flex items-center gap-1.5" style={{ color: PALETTE.muted }}>
                        <Clock className="w-3.5 h-3.5" />
                        <span>Baseline ETA</span>
                      </div>
                      <div className="text-2xl font-semibold mt-1" style={{ color: PALETTE.sage }}>
                        12 min
                      </div>
                    </div>
                    <div
                      className="p-4 rounded-[12px]"
                      style={{
                        backgroundColor: PALETTE.canvas,
                        border: `1px solid ${PALETTE.cardBorder}`,
                      }}
                    >
                      <div className="text-xs" style={{ color: PALETTE.muted }}>
                        Distance
                      </div>
                      <div className="text-2xl font-semibold mt-1">5.2 km</div>
                    </div>
                  </div>

                  {/* Segment Status List */}
                  <div>
                    <div className="text-xs font-semibold mb-2.5">Baseline Route Segments</div>
                    <div className="space-y-2">
                      {[
                        { name: 'Main Road (R12)', status: 'Clear', tone: PALETTE.sage },
                        { name: 'Central Junction (R18)', status: 'Moderate', tone: PALETTE.ochre },
                        { name: 'Hospital Road → CMC', status: 'Clear', tone: PALETTE.sage },
                      ].map((seg) => (
                        <div
                          key={seg.name}
                          className="px-3.5 py-2.5 rounded-[10px] flex items-center justify-between text-xs"
                          style={{
                            backgroundColor: PALETTE.canvas,
                            border: `1px solid ${PALETTE.cardBorder}`,
                          }}
                        >
                          <span className="font-medium">{seg.name}</span>
                          <span style={{ color: seg.tone }} className="font-semibold">
                            {seg.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Toggleable Historical Traffic Baseline (Crystallized) */}
                  <div
                    className="p-4 rounded-[12px]"
                    style={{
                      backgroundColor: PALETTE.canvas,
                      border: `1px solid ${PALETTE.cardBorder}`,
                    }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold flex items-center gap-1.5">
                        <BarChart3 className="w-3.5 h-3.5" style={{ color: PALETTE.accent }} />
                        Historical Traffic (Crystallized)
                      </span>
                      <button
                        onClick={() => setShowHistorical((v) => !v)}
                        className="text-[11px] font-medium underline"
                        style={{ color: PALETTE.accent }}
                      >
                        {showHistorical ? 'Hide' : 'Show'}
                      </button>
                    </div>
                    {showHistorical && (
                      <div>
                        <div className="flex items-end gap-1.5 h-12 mt-2">
                          {[35, 68, 82, 50, 42, 60, 88, 62].map((val, idx) => (
                            <div
                              key={idx}
                              className="flex-1 rounded-t"
                              style={{
                                height: `${val}%`,
                                backgroundColor: val > 75 ? PALETTE.ochre : 'rgba(43, 76, 89, 0.35)',
                              }}
                            />
                          ))}
                        </div>
                        <div
                          className="flex justify-between text-[10px] font-mono mt-1.5"
                          style={{ color: PALETTE.muted }}
                        >
                          <span>08:00 Peak</span>
                          <span>12:00</span>
                          <span>18:00 Peak</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => setActiveScreen(3)}
                  className="w-full mt-5 py-3 px-4 rounded-[11px] text-[13px] font-semibold text-white flex items-center justify-center gap-2 transition hover:opacity-95"
                  style={{ backgroundColor: PALETTE.terracotta }}
                >
                  <span>Simulate Live Incident</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </SurfaceCard>
            </div>
          )}

          {/* =============================================================== */}
          {/* SCREEN 03 · INCIDENT CENTER (EVENT SIMULATOR)                   */}
          {/* =============================================================== */}
          {activeScreen === 3 && (
            <div className="max-w-[1220px] mx-auto flex flex-col gap-5">
              {/* Calm, High-Clarity Alert Banner */}
              {incidentTriggered ? (
                <div
                  className="px-5 py-3.5 rounded-[12px] flex items-center justify-between gap-4"
                  style={{
                    backgroundColor: selectedIncident.bg,
                    border: `1px solid ${selectedIncident.tone}`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    {selectedIncident.id === 'rain' ? (
                      <CloudRain className="w-5 h-5 shrink-0" style={{ color: selectedIncident.tone }} />
                    ) : (
                      <ShieldAlert className="w-5 h-5 shrink-0" style={{ color: selectedIncident.tone }} />
                    )}
                    <span className="text-[13px] font-medium" style={{ color: PALETTE.ink }}>
                      {selectedIncident.alertText}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setIncidentTriggered(false)}
                      className="px-3 py-1.5 rounded-[9px] text-xs font-medium"
                      style={{
                        backgroundColor: '#FFFFFF',
                        border: `1px solid ${PALETTE.cardBorder}`,
                        color: PALETTE.muted,
                      }}
                    >
                      Clear Incident
                    </button>
                    <button
                      onClick={() => setActiveScreen(4)}
                      className="px-3.5 py-1.5 rounded-[9px] text-xs font-semibold text-white"
                      style={{ backgroundColor: PALETTE.accent }}
                    >
                      Inspect Fluid Attention →
                    </button>
                  </div>
                </div>
              ) : (
                <div
                  className="px-5 py-3.5 rounded-[12px] flex items-center justify-between gap-4"
                  style={{
                    backgroundColor: PALETTE.sageSoft,
                    border: `1px solid ${PALETTE.sage}`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: PALETTE.sage }} />
                    <span className="text-[13px] font-medium" style={{ color: PALETTE.ink }}>
                      Baseline Clear: Select any incident card below to simulate a live disruption.
                    </span>
                  </div>
                </div>
              )}

              {/* Map + 3 Clickable Incident Cards */}
              <div className="grid grid-cols-12 gap-6 min-h-[380px]">
                <div className="col-span-8">
                  <VelloreEditorialMap
                    mode={incidentTriggered ? 'incident' : 'live'}
                    activeIncident={incidentTriggered ? selectedIncident : null}
                  />
                </div>

                <SurfaceCard className="col-span-4 p-6 flex flex-col justify-between">
                  <div>
                    <h2 className="text-sm font-semibold">Live Incident Simulator</h2>
                    <p className="text-xs mt-1 mb-4" style={{ color: PALETTE.muted }}>
                      Select an event to inject into the Vellore road graph.
                    </p>

                    <div className="space-y-3">
                      {INCIDENT_CARDS.map((card) => {
                        const isSelected = incidentTriggered && selectedIncident.id === card.id;
                        return (
                          <button
                            key={card.id}
                            onClick={() => handleTriggerIncident(card)}
                            className="w-full text-left p-4 rounded-[12px] transition"
                            style={{
                              backgroundColor: isSelected ? card.bg : PALETTE.canvas,
                              border: isSelected
                                ? `1.5px solid ${card.tone}`
                                : `1px solid ${PALETTE.cardBorder}`,
                            }}
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[13px] font-semibold">{card.title}</span>
                              <span
                                className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: '#FFFFFF',
                                  color: card.tone,
                                  border: `1px solid ${PALETTE.cardBorder}`,
                                }}
                              >
                                {card.severity}
                              </span>
                            </div>
                            <div className="text-[11px] font-mono mt-1" style={{ color: PALETTE.accent }}>
                              {card.road}
                            </div>
                            <p className="text-xs mt-1.5 leading-relaxed" style={{ color: PALETTE.muted }}>
                              {card.desc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </SurfaceCard>
              </div>

              {/* Bottom Minimal 3-Row Event Log */}
              <SurfaceCard className="p-5 flex items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="text-xs font-semibold mb-2.5">
                    Real-Time Event Log (Simulated Telemetry)
                  </div>
                  <table className="w-full text-xs">
                    <tbody className="divide-y divide-[#EFECE6]">
                      {(incidentTriggered
                        ? selectedIncident.eventLog
                        : [
                            { time: '10:32:00', event: 'Baseline corridor R12 → R18 monitoring nominal', status: 'Normal', tone: PALETTE.sage },
                          ]
                      ).map((row, idx) => (
                        <tr key={idx}>
                          <td className="py-2 font-mono w-28" style={{ color: PALETTE.muted }}>
                            {row.time}
                          </td>
                          <td className="py-2 font-medium">{row.event}</td>
                          <td className="py-2 text-right font-semibold" style={{ color: row.tone }}>
                            {row.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <button
                  onClick={() => setActiveScreen(4)}
                  className="px-5 py-3 rounded-[11px] text-[13px] font-semibold text-white flex items-center gap-2 shrink-0"
                  style={{ backgroundColor: PALETTE.accent }}
                >
                  <span>Inspect Fluid Attention</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </SurfaceCard>
            </div>
          )}

          {/* =============================================================== */}
          {/* SCREEN 04 · FLUID INTELLIGENCE (FEATURE ATTENTION ANALYSIS)     */}
          {/* =============================================================== */}
          {activeScreen === 4 && (
            <div className="max-w-[1220px] mx-auto flex flex-col gap-6">
              {/* Detected Conditions Strip + Illustrative Note */}
              <SurfaceCard className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-semibold mr-1">Detected Conditions:</span>
                  {[
                    { label: 'Accident Detected', bg: PALETTE.terracottaSoft, tone: PALETTE.terracotta },
                    { label: 'Road Blockage Confirmed', bg: PALETTE.terracottaSoft, tone: PALETTE.terracotta },
                    { label: 'Heavy Traffic', bg: PALETTE.ochreSoft, tone: PALETTE.ochre },
                    { label: 'Weather Impact', bg: PALETTE.canvas, tone: PALETTE.accent },
                  ].map((pill) => (
                    <span
                      key={pill.label}
                      className="text-xs font-medium px-3 py-1 rounded-full"
                      style={{ backgroundColor: pill.bg, color: pill.tone }}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>

                <span
                  className="text-[11px] font-medium px-2.5 py-1 rounded-md"
                  style={{ backgroundColor: PALETTE.canvas, color: PALETTE.muted }}
                >
                  Illustrative Simulation Weights
                </span>
              </SurfaceCard>

              {/* 2-Column Core Analysis: Feature Bars + 4x4 Heatmap */}
              <div className="grid grid-cols-12 gap-6">
                {/* Left: Feature Attention Weights (6 cols) */}
                <SurfaceCard className="col-span-6 p-6">
                  <h2 className="text-sm font-semibold">Feature Attention Weights</h2>
                  <p className="text-xs mt-1 mb-5" style={{ color: PALETTE.muted }}>
                    Click a feature to highlight its corresponding road-graph attention row.
                  </p>

                  <div className="space-y-3.5">
                    {ATTENTION_FEATURES.map((feat) => {
                      const isSelected = selectedFeatureKey === feat.key;
                      return (
                        <button
                          key={feat.key}
                          onClick={() => setSelectedFeatureKey(feat.key)}
                          className="w-full text-left p-3.5 rounded-[12px] transition"
                          style={{
                            backgroundColor: isSelected ? PALETTE.canvas : '#FFFFFF',
                            border: isSelected
                              ? `1.5px solid ${feat.tone}`
                              : `1px solid ${PALETTE.cardBorder}`,
                          }}
                        >
                          <AttentionProgressBar label={feat.label} weight={feat.weight} tone={feat.tone} />
                        </button>
                      );
                    })}
                  </div>

                  {/* Highlighted Explanation Note */}
                  <div
                    className="mt-4 p-3.5 rounded-[10px] text-xs leading-relaxed"
                    style={{ backgroundColor: PALETTE.canvas, color: PALETTE.muted }}
                  >
                    <strong style={{ color: PALETTE.ink }}>{activeFeatureObj.label}:</strong>{' '}
                    {activeFeatureObj.detail}
                  </div>
                </SurfaceCard>

                {/* Right: 4x4 Road-to-Feature Attention Heatmap + Impact Table (6 cols) */}
                <div className="col-span-6 flex flex-col gap-6">
                  <SurfaceCard className="p-6">
                    <h2 className="text-sm font-semibold mb-1">Road × Feature Attention Heatmap</h2>
                    <p className="text-xs mb-4" style={{ color: PALETTE.muted }}>
                      Attention intensity across Vellore graph edges (terracotta = penalty, sage = priority corridor).
                    </p>

                    <div
                      className="rounded-[10px] overflow-hidden"
                      style={{ border: `1px solid ${PALETTE.cardBorder}` }}
                    >
                      <table className="w-full text-xs">
                        <thead>
                          <tr style={{ backgroundColor: PALETTE.canvas, color: PALETTE.muted }}>
                            <th className="p-2.5 text-left font-semibold">Road Edge</th>
                            <th className="p-2 text-center font-semibold">Block</th>
                            <th className="p-2 text-center font-semibold">Rain</th>
                            <th className="p-2 text-center font-semibold">Cong.</th>
                            <th className="p-2 text-center font-semibold">Prox.</th>
                          </tr>
                        </thead>
                        <tbody>
                          {HEATMAP_ROWS.map((row) => {
                            const isRowHighlighted = row.key === selectedFeatureKey;
                            return (
                              <tr
                                key={row.road}
                                className="border-t border-[#EFECE6]"
                                style={{
                                  outline: isRowHighlighted ? `2px solid ${PALETTE.accent}` : 'none',
                                }}
                              >
                                <td className="p-2.5 font-mono font-medium">{row.road}</td>
                                {row.scores.map((val, idx) => {
                                  const isPriorityCol = idx === 3;
                                  const alpha = Math.min(0.85, val * 1.15 + 0.08);
                                  const textColor = val >= 0.4 ? '#FFFFFF' : PALETTE.ink;
                                  const cellBg = isPriorityCol
                                    ? `rgba(46, 125, 91, ${alpha})`
                                    : `rgba(200, 75, 49, ${alpha})`;
                                  return (
                                    <td
                                      key={idx}
                                      className="p-2.5 text-center font-mono font-semibold"
                                      style={{ backgroundColor: cellBg, color: textColor }}
                                    >
                                      {val.toFixed(2)}
                                    </td>
                                  );
                                })}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </SurfaceCard>

                  {/* Graph Routing Impact Table */}
                  <SurfaceCard className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="text-sm font-semibold mb-3">Graph Routing Impact</h2>
                      <table className="w-full text-xs">
                        <tbody className="divide-y divide-[#EFECE6]">
                          {ATTENTION_FEATURES.map((f) => (
                            <tr key={f.key}>
                              <td className="py-2 font-medium">{f.label}</td>
                              <td className="py-2 text-right font-mono font-semibold" style={{ color: f.tone }}>
                                {f.impact}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <button
                      onClick={() => setActiveScreen(5)}
                      className="w-full mt-5 py-3 px-4 rounded-[11px] text-[13px] font-semibold text-white flex items-center justify-center gap-2"
                      style={{ backgroundColor: PALETTE.accent }}
                    >
                      <span>Recalculate Route</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </SurfaceCard>
                </div>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SCREEN 05 · ROUTE ADAPTATION (BEFORE vs. AFTER)                 */}
          {/* =============================================================== */}
          {activeScreen === 5 && (
            <div className="max-w-[1220px] mx-auto flex flex-col gap-5">
              {/* Interactive Before / After Toggle */}
              <div className="flex items-center justify-between">
                <p className="text-xs" style={{ color: PALETTE.muted }}>
                  Toggle between the initial Crystallized baseline and the Fluid adapted detour.
                </p>
                <div
                  className="p-1 rounded-[11px] inline-flex gap-1"
                  style={{
                    backgroundColor: PALETTE.sidebar,
                    border: `1px solid ${PALETTE.sidebarBorder}`,
                  }}
                >
                  <button
                    onClick={() => setRouteToggle('before')}
                    className="px-4 py-1.5 rounded-[8px] text-xs font-semibold transition"
                    style={{
                      backgroundColor: routeToggle === 'before' ? PALETTE.card : 'transparent',
                      color: routeToggle === 'before' ? PALETTE.ink : PALETTE.muted,
                    }}
                  >
                    Before Incident
                  </button>
                  <button
                    onClick={() => setRouteToggle('after')}
                    className="px-4 py-1.5 rounded-[8px] text-xs font-semibold transition"
                    style={{
                      backgroundColor: routeToggle === 'after' ? PALETTE.card : 'transparent',
                      color: routeToggle === 'after' ? PALETTE.sage : PALETTE.muted,
                    }}
                  >
                    After Adaptation
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-6 min-h-[520px]">
                <div className="col-span-8">
                  <VelloreEditorialMap
                    mode={routeToggle === 'before' ? 'before' : 'after'}
                    activeIncident={selectedIncident}
                  />
                </div>

                {/* Right Comparison Panel */}
                <SurfaceCard className="col-span-4 p-6 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h2 className="text-sm font-semibold">Route Comparison</h2>

                    {/* Original Route Card */}
                    <div
                      className="p-4 rounded-[12px]"
                      style={{
                        backgroundColor: PALETTE.terracottaSoft,
                        border: '1px solid rgba(200, 75, 49, 0.35)',
                      }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className="text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: PALETTE.terracotta }}
                        >
                          Original Route
                        </span>
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white"
                          style={{ color: PALETTE.terracotta }}
                        >
                          Road Blocked
                        </span>
                      </div>
                      <div className="text-xs font-medium mb-2">
                        Main Road (R12) → Central Junction (R18) → Hospital Road → CMC Hospital
                      </div>
                      <div className="flex items-center gap-4 text-xs font-mono">
                        <span className="line-through" style={{ color: PALETTE.terracotta }}>
                          12 min
                        </span>
                        <span style={{ color: PALETTE.muted }}>5.2 km</span>
                      </div>
                    </div>

                    {/* Adapted Route Card */}
                    <div
                      className="p-4 rounded-[12px]"
                      style={{
                        backgroundColor: PALETTE.sageSoft,
                        border: `1.5px solid ${PALETTE.sage}`,
                      }}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span
                          className="text-[11px] font-bold uppercase tracking-wider"
                          style={{ color: PALETTE.sage }}
                        >
                          Adapted Route
                        </span>
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-white inline-flex items-center gap-1"
                          style={{ backgroundColor: PALETTE.sage }}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          Selected
                        </span>
                      </div>
                      <div className="text-xs font-semibold mb-2">
                        Ring Road (R21) → East Junction → CMC Hospital
                      </div>
                      <div className="flex items-center gap-4 text-xs font-mono">
                        <span className="text-sm font-bold" style={{ color: PALETTE.sage }}>
                          9 min
                        </span>
                        <span style={{ color: PALETTE.muted }}>5.8 km</span>
                      </div>
                    </div>

                    {/* Calm Sage-Tinted Summary Pill */}
                    <div
                      className="p-4 rounded-[12px] flex items-center gap-3"
                      style={{
                        backgroundColor: PALETTE.sageSoft,
                        border: `1px solid ${PALETTE.cardBorder}`,
                      }}
                    >
                      <TrendingDown className="w-5 h-5 shrink-0" style={{ color: PALETTE.sage }} />
                      <div className="text-xs font-semibold" style={{ color: PALETTE.sage }}>
                        3 minutes saved via Ring Road (R21)
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveScreen(6)}
                    className="w-full mt-5 py-3 px-4 rounded-[11px] text-[13px] font-semibold text-white flex items-center justify-center gap-2"
                    style={{ backgroundColor: PALETTE.accent }}
                  >
                    <span>View AI Decision Report</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </SurfaceCard>
              </div>
            </div>
          )}

          {/* =============================================================== */}
          {/* SCREEN 06 · AI EXPLAINABILITY (XAI DECISION REPORT)             */}
          {/* =============================================================== */}
          {activeScreen === 6 && (
            <div className="max-w-[1220px] mx-auto grid grid-cols-12 gap-6 min-h-[560px]">
              {/* Left Column: Mini Map Snapshot (4 cols) */}
              <SurfaceCard className="col-span-4 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-sm font-semibold">Detour Verification Snapshot</h2>
                  <p className="text-xs mt-1 mb-4" style={{ color: PALETTE.muted }}>
                    Blocked Main Road (R12) excluded in favor of Ring Road (R21).
                  </p>
                  <div className="h-[260px]">
                    <VelloreEditorialMap mode="mini" activeIncident={selectedIncident} />
                  </div>
                </div>

                <div
                  className="mt-5 p-4 rounded-[12px] text-xs space-y-1.5"
                  style={{
                    backgroundColor: PALETTE.canvas,
                    border: `1px solid ${PALETTE.cardBorder}`,
                  }}
                >
                  <div className="font-semibold">Graph Edge Cost Delta</div>
                  <div className="flex justify-between font-mono">
                    <span style={{ color: PALETTE.muted }}>R12 (Main Rd)</span>
                    <span style={{ color: PALETTE.terracotta }}>3.2m → ∞</span>
                  </div>
                  <div className="flex justify-between font-mono">
                    <span style={{ color: PALETTE.muted }}>R21 (Ring Rd)</span>
                    <span style={{ color: PALETTE.sage }}>4.8m → 4.5m</span>
                  </div>
                </div>
              </SurfaceCard>

              {/* Center Column: Compact Feature Attention Visualization (4 cols) */}
              <SurfaceCard className="col-span-4 p-6 flex flex-col justify-between">
                <div>
                  <h2 className="text-sm font-semibold">Feature Attention Attribution</h2>
                  <p className="text-xs mt-1 mb-5" style={{ color: PALETTE.muted }}>
                    Illustrative weights explaining why the Fluid layer overrode historical priors.
                  </p>

                  <div className="space-y-4">
                    {ATTENTION_FEATURES.map((feat) => (
                      <AttentionProgressBar
                        key={feat.key}
                        label={feat.label}
                        weight={feat.weight}
                        tone={feat.tone}
                      />
                    ))}
                  </div>
                </div>

                {/* Calm Bordered Counterfactual Box */}
                <div
                  className="mt-6 p-4 rounded-[12px]"
                  style={{
                    backgroundColor: PALETTE.canvas,
                    border: `1px solid ${PALETTE.cardBorder}`,
                  }}
                >
                  <div className="text-xs font-semibold mb-1.5" style={{ color: PALETTE.accent }}>
                    Counterfactual Analysis (&ldquo;What If?&rdquo;)
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: PALETTE.muted }}>
                    Without the R12 blockage, the original Main Road route would have remained optimal at 12 min.
                  </p>
                </div>
              </SurfaceCard>

              {/* Right Column: Numbered Reasoning Sequence + Restart Demo (4 cols) */}
              <SurfaceCard className="col-span-4 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-sm font-semibold">Reasoning Sequence</h2>
                    <span
                      className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: PALETTE.sageSoft, color: PALETTE.sage }}
                    >
                      Auditable XAI
                    </span>
                  </div>

                  <ol className="space-y-3">
                    {REASONING_STEPS.map((stepText, idx) => (
                      <li
                        key={idx}
                        className="p-3 rounded-[10px] flex items-start gap-3 text-xs leading-relaxed"
                        style={{
                          backgroundColor: PALETTE.canvas,
                          border: `1px solid ${PALETTE.cardBorder}`,
                        }}
                      >
                        <span
                          className="w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0"
                          style={{ backgroundColor: PALETTE.accent, color: '#FFFFFF' }}
                        >
                          {idx + 1}
                        </span>
                        <span className="font-medium">{stepText}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <button
                  onClick={handleRestartDemo}
                  className="w-full mt-6 py-3 px-4 rounded-[11px] text-[13px] font-semibold flex items-center justify-center gap-2 transition hover:bg-[#EFECE6]"
                  style={{
                    backgroundColor: PALETTE.canvas,
                    border: `1px solid ${PALETTE.cardBorder}`,
                    color: PALETTE.ink,
                  }}
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restart Demo</span>
                </button>
              </SurfaceCard>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
