import { useState, useEffect, useRef } from "react";
import {
  Home,
  ScanLine,
  History,
  Settings,
  Zap,
  Shield,
  ChevronRight,
  Image,
  FileText,
  Copy,
  Camera,
  Aperture,
  Download,
  Check,
  CheckCircle2,
  Trash2,
  RotateCcw,
  Star,
  Lock,
  Cpu,
  HardDrive,
  Clock,
  Smile,
  X,
} from "lucide-react";

type Screen = "home" | "filter" | "scan" | "confirm" | "results";
type NavTab = "home" | "scan" | "history" | "settings";

const CATEGORIES = [
  { id: "memes", label: "Memes", icon: Smile, color: "#F59E0B", bg: "#FEF3C7", count: 84 },
  { id: "screenshots", label: "Screenshots", icon: ScanLine, color: "#8B5CF6", bg: "#EDE9FE", count: 212 },
  { id: "duplicates", label: "Duplicate Selfies", icon: Copy, color: "#2563EB", bg: "#DBEAFE", count: 67 },
  { id: "notes", label: "Notes", icon: FileText, color: "#10B981", bg: "#D1FAE5", count: 33 },
  { id: "blurry", label: "Blurry Photos", icon: Aperture, color: "#EF4444", bg: "#FEE2E2", count: 28 },
  { id: "downloads", label: "Downloads", icon: Download, color: "#6366F1", bg: "#EEF2FF", count: 41 },
];

const MOCK_IMAGES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  category: CATEGORIES[i % CATEGORIES.length].label,
  categoryColor: CATEGORIES[i % CATEGORIES.length].color,
  size: `${(Math.random() * 4 + 0.4).toFixed(1)} MB`,
  selected: true,
  hue: [200, 280, 150, 30, 0, 240][i % 6],
}));

const SCAN_STEPS = [
  { label: "Detecting memes", delay: 600 },
  { label: "OCR text analysis", delay: 1400 },
  { label: "Finding duplicates", delay: 2300 },
  { label: "Detecting blurry photos", delay: 3200 },
  { label: "Scanning downloads", delay: 4000 },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [navTab, setNavTab] = useState<NavTab>("home");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanSteps, setScanSteps] = useState<boolean[]>([]);
  const [images, setImages] = useState(MOCK_IMAGES);
  const [transitioning, setTransitioning] = useState(false);
  const scanRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const navigate = (to: Screen) => {
    setTransitioning(true);
    setTimeout(() => {
      setScreen(to);
      setTransitioning(false);
      if (to === "home") setNavTab("home");
      else if (to === "scan" || to === "filter") setNavTab("scan");
      else if (to === "history") setNavTab("history");
    }, 180);
  };

  const handleNavTab = (tab: NavTab) => {
    setNavTab(tab);
    if (tab === "home") navigate("home");
    else if (tab === "scan") navigate("filter");
    else if (tab === "history") navigate("results");
    else if (tab === "settings") navigate("home");
  };

  const toggleCategory = (id: string) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const startScan = () => {
    setScanProgress(0);
    setScanSteps([]);
    navigate("scan");
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 4 + 2;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => navigate("confirm"), 600);
      }
      setScanProgress(Math.min(100, Math.round(progress)));
    }, 120);
    scanRef.current = interval;

    SCAN_STEPS.forEach((step, i) => {
      setTimeout(() => {
        setScanSteps((prev) => [...prev, true].slice(0, i + 1));
      }, step.delay);
    });
  };

  const toggleImage = (id: number) => {
    setImages((prev) =>
      prev.map((img) => (img.id === id ? { ...img, selected: !img.selected } : img))
    );
  };

  const selectAll = () => setImages((prev) => prev.map((img) => ({ ...img, selected: true })));

  const selectedCount = images.filter((i) => i.selected).length;
  const selectedGB = (
    images.filter((i) => i.selected).reduce((acc, img) => acc + parseFloat(img.size), 0) / 1024
  ).toFixed(1);

  useEffect(() => () => { if (scanRef.current) clearInterval(scanRef.current); }, []);

  const radius = 80;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (scanProgress / 100) * circ;

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #EEF2FF 0%, #DBEAFE 40%, #E0F2FE 100%)", fontFamily: "'Roboto', sans-serif" }}
    >
      {/* Phone Frame */}
      <div
        className="relative flex flex-col overflow-hidden"
        style={{
          width: 390,
          height: 844,
          borderRadius: 48,
          background: "#F8FAFF",
          boxShadow: "0 40px 120px rgba(37,99,235,0.22), 0 8px 32px rgba(0,0,0,0.18), inset 0 1px 0 rgba(255,255,255,0.8)",
          border: "1px solid rgba(255,255,255,0.6)",
        }}
      >
        {/* Status Bar */}
        <div className="flex items-center justify-between px-8 pt-3 pb-1" style={{ background: "transparent" }}>
          <span className="text-xs font-medium" style={{ color: "#0D1B3E", fontFamily: "'Roboto', sans-serif" }}>9:41</span>
          <div className="flex items-center gap-1">
            <div className="flex gap-0.5 items-end h-3">
              {[3, 5, 7, 9].map((h, i) => (
                <div key={i} className="w-1 rounded-sm" style={{ height: h, background: "#0D1B3E", opacity: i < 3 ? 1 : 0.3 }} />
              ))}
            </div>
            <div className="w-4 h-2.5 rounded-sm border border-current relative" style={{ color: "#0D1B3E" }}>
              <div className="absolute inset-0.5 rounded-sm" style={{ background: "#0D1B3E", right: "25%" }} />
            </div>
          </div>
        </div>

        {/* Screen Content */}
        <div
          className="flex-1 overflow-hidden relative"
          style={{
            opacity: transitioning ? 0 : 1,
            transform: transitioning ? "translateY(8px)" : "translateY(0)",
            transition: "opacity 0.18s ease, transform 0.18s ease",
          }}
        >
          {screen === "home" && <HomeScreen onStartScan={() => navigate("filter")} />}
          {screen === "filter" && (
            <FilterScreen
              selected={selectedCategories}
              onToggle={toggleCategory}
              onStart={startScan}
            />
          )}
          {screen === "scan" && (
            <ScanScreen
              progress={scanProgress}
              steps={scanSteps}
              radius={radius}
              circ={circ}
              offset={offset}
            />
          )}
          {screen === "confirm" && (
            <ConfirmScreen
              images={images}
              onToggle={toggleImage}
              onSelectAll={selectAll}
              onDelete={() => navigate("results")}
              selectedCount={selectedCount}
              selectedGB={selectedGB}
            />
          )}
          {screen === "results" && <ResultsScreen onFinish={() => navigate("home")} onRescan={() => navigate("filter")} />}
        </div>

        {/* Bottom Navigation */}
        <BottomNav active={navTab} onTab={handleNavTab} />

        {/* Home Indicator */}
        <div className="flex justify-center pb-2 pt-1">
          <div className="w-32 h-1 rounded-full" style={{ background: "rgba(13,27,62,0.2)" }} />
        </div>
      </div>
    </div>
  );
}

/* ── HOME SCREEN ─────────────────────────────────────────────── */
function HomeScreen({ onStartScan }: { onStartScan: () => void }) {
  const used = 47.3;
  const total = 128;
  const pct = (used / total) * 100;

  return (
    <div className="h-full overflow-y-auto" style={{ paddingBottom: 0 }}>
      {/* Header */}
      <div className="px-6 pt-4 pb-2">
        <div className="flex items-center justify-between mb-1">
          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #2563EB, #1D4ED8)" }}>
                <Zap size={16} className="text-white" strokeWidth={2.5} />
              </div>
              <span className="text-lg font-bold" style={{ color: "#0D1B3E", letterSpacing: "-0.3px" }}>SmartClean AI</span>
            </div>
            <p className="text-xs" style={{ color: "#64748B" }}>Free up space, keep your privacy.</p>
          </div>
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "#EEF2FF" }}>
            <div className="w-7 h-7 rounded-full" style={{ background: "linear-gradient(135deg, #93C5FD, #2563EB)" }} />
          </div>
        </div>
      </div>

      {/* Storage Card */}
      <div className="mx-6 mb-4 rounded-3xl p-5 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1E40AF 0%, #2563EB 55%, #3B82F6 100%)", boxShadow: "0 8px 32px rgba(37,99,235,0.35)" }}>
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10" style={{ background: "white", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full opacity-10" style={{ background: "white", transform: "translate(-30%, 30%)" }} />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <HardDrive size={16} className="text-blue-200" />
            <span className="text-sm text-blue-100 font-medium">Phone Storage</span>
          </div>
          <div className="flex items-end gap-2 mb-3">
            <span className="text-4xl font-bold text-white" style={{ letterSpacing: "-1px" }}>{used}</span>
            <span className="text-blue-200 text-sm mb-1">/ {total} GB used</span>
          </div>
          {/* Progress bar */}
          <div className="w-full h-2 rounded-full mb-3" style={{ background: "rgba(255,255,255,0.2)" }}>
            <div className="h-full rounded-full" style={{ width: `${pct}%`, background: "linear-gradient(90deg, #93C5FD, #FFFFFF)" }} />
          </div>
          <div className="flex gap-4">
            {[{ label: "Junk files", val: "8.2 GB", c: "#FCD34D" }, { label: "Duplicates", val: "4.1 GB", c: "#6EE7B7" }, { label: "Blurry", val: "1.9 GB", c: "#FCA5A5" }].map((item) => (
              <div key={item.label}>
                <div className="text-xs mb-0.5" style={{ color: "rgba(255,255,255,0.65)" }}>{item.label}</div>
                <div className="text-sm font-semibold" style={{ color: item.c }}>{item.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Privacy Badge */}
      <div className="mx-6 mb-4 rounded-2xl px-4 py-3 flex items-center gap-3" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#DCFCE7" }}>
          <Shield size={16} style={{ color: "#16A34A" }} />
        </div>
        <div>
          <div className="text-xs font-semibold" style={{ color: "#15803D" }}>100% On-Device AI</div>
          <div className="text-xs" style={{ color: "#4ADE80" }}>Your photos never leave your device</div>
        </div>
        <Lock size={14} style={{ color: "#16A34A", marginLeft: "auto" }} />
      </div>

      {/* Quick Stats */}
      <div className="px-6 mb-4 grid grid-cols-3 gap-3">
        {[
          { label: "Last Scan", val: "2 days ago", icon: Clock, color: "#2563EB", bg: "#DBEAFE" },
          { label: "Freed", val: "12.4 GB", icon: Zap, color: "#10B981", bg: "#D1FAE5" },
          { label: "Scans Run", val: "7 total", icon: Star, color: "#F59E0B", bg: "#FEF3C7" },
        ].map((stat) => (
          <div key={stat.label} className="rounded-2xl p-3 flex flex-col items-center text-center" style={{ background: "#FFFFFF", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <div className="w-8 h-8 rounded-xl flex items-center justify-center mb-1.5" style={{ background: stat.bg }}>
              <stat.icon size={15} style={{ color: stat.color }} />
            </div>
            <div className="text-sm font-bold" style={{ color: "#0D1B3E" }}>{stat.val}</div>
            <div className="text-xs" style={{ color: "#94A3B8" }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div className="px-6 mb-4">
        <button
          onClick={onStartScan}
          className="w-full py-4 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 active:scale-98 transition-transform"
          style={{
            background: "linear-gradient(135deg, #2563EB, #1D4ED8)",
            boxShadow: "0 6px 24px rgba(37,99,235,0.38)",
            fontSize: 16,
            letterSpacing: "0.2px",
          }}
        >
          <Zap size={18} strokeWidth={2.5} />
          Start Smart Scan
        </button>
      </div>

      {/* AI Feature Chips */}
      <div className="px-6 mb-2">
        <div className="text-xs font-medium mb-2" style={{ color: "#94A3B8" }}>POWERED BY</div>
        <div className="flex flex-wrap gap-2">
          {["Vision AI", "OCR Engine", "Similarity Hash", "Blur Detection"].map((chip) => (
            <span key={chip} className="text-xs px-3 py-1 rounded-full font-medium" style={{ background: "#EEF2FF", color: "#2563EB" }}>
              <Cpu size={11} className="inline mr-1" />{chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── FILTER SCREEN ────────────────────────────────────────────── */
function FilterScreen({
  selected,
  onToggle,
  onStart,
}: {
  selected: string[];
  onToggle: (id: string) => void;
  onStart: () => void;
}) {
  const allSelected = selected.length === CATEGORIES.length;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 pt-4 pb-3">
        <h1 className="text-2xl font-bold mb-1" style={{ color: "#0D1B3E", letterSpacing: "-0.5px" }}>
          What would you like to clean?
        </h1>
        <p className="text-sm" style={{ color: "#64748B" }}>Select one or more categories</p>
      </div>

      {/* Privacy badge */}
      <div className="mx-6 mb-4 px-4 py-2.5 rounded-2xl flex items-center gap-2" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
        <Shield size={14} style={{ color: "#16A34A" }} />
        <span className="text-xs font-semibold" style={{ color: "#15803D" }}>100% On-Device AI · Your data stays local</span>
      </div>

      {/* Category Grid */}
      <div className="flex-1 px-6 overflow-y-auto">
        <div className="grid grid-cols-2 gap-3 mb-3">
          {CATEGORIES.map((cat) => {
            const active = selected.includes(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => onToggle(cat.id)}
                className="rounded-2xl p-4 text-left relative transition-all"
                style={{
                  background: active ? cat.bg : "#FFFFFF",
                  border: `2px solid ${active ? cat.color : "rgba(0,0,0,0.06)"}`,
                  boxShadow: active ? `0 4px 16px ${cat.color}28` : "0 2px 8px rgba(0,0,0,0.05)",
                  transform: active ? "scale(1.01)" : "scale(1)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-2.5"
                  style={{ background: active ? cat.color : cat.bg }}
                >
                  <cat.icon size={20} color={active ? "#fff" : cat.color} strokeWidth={2} />
                </div>
                <div className="text-sm font-semibold mb-0.5" style={{ color: "#0D1B3E" }}>{cat.label}</div>
                <div className="text-xs" style={{ color: "#94A3B8" }}>{cat.count} found</div>
                {active && (
                  <div className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center" style={{ background: cat.color }}>
                    <Check size={11} color="white" strokeWidth={3} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Select All */}
        <button
          onClick={() => CATEGORIES.forEach((c) => { if (!selected.includes(c.id)) onToggle(c.id); })}
          className="w-full py-2.5 rounded-xl text-sm font-medium mb-4"
          style={{ background: "#EEF2FF", color: "#2563EB" }}
        >
          {allSelected ? "All Selected ✓" : "Select All Categories"}
        </button>
      </div>

      {/* CTA */}
      <div className="px-6 pb-2 pt-2">
        <button
          onClick={selected.length > 0 ? onStart : undefined}
          className="w-full py-4 rounded-2xl font-semibold text-white flex items-center justify-center gap-2 transition-all"
          style={{
            background: selected.length > 0 ? "linear-gradient(135deg, #2563EB, #1D4ED8)" : "#CBD5E1",
            boxShadow: selected.length > 0 ? "0 6px 24px rgba(37,99,235,0.35)" : "none",
            fontSize: 16,
            cursor: selected.length > 0 ? "pointer" : "default",
          }}
        >
          <ScanLine size={18} strokeWidth={2.5} />
          {selected.length > 0 ? `Start Scan · ${selected.length} categories` : "Select at least one"}
        </button>
      </div>
    </div>
  );
}

/* ── SCAN SCREEN ─────────────────────────────────────────────── */
function ScanScreen({
  progress,
  steps,
  radius,
  circ,
  offset,
}: {
  progress: number;
  steps: boolean[];
  radius: number;
  circ: number;
  offset: number;
}) {
  const size = radius * 2 + 40;
  return (
    <div className="h-full flex flex-col items-center justify-center px-6">
      {/* Title */}
      <div className="text-center mb-8">
        <div className="text-xl font-bold mb-1" style={{ color: "#0D1B3E" }}>Scanning your device</div>
        <div className="text-sm" style={{ color: "#64748B" }}>AI is analyzing your files locally</div>
      </div>

      {/* Circular Progress */}
      <div className="relative mb-8" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="rotate-[-90deg]">
          {/* Track */}
          <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E2E8F0" strokeWidth={10} />
          {/* Progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="url(#grad)"
            strokeWidth={10}
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 0.15s ease" }}
          />
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
        </svg>
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-bold" style={{ color: "#0D1B3E", letterSpacing: "-1px" }}>{progress}%</div>
          <div className="text-xs font-medium mt-0.5" style={{ color: "#64748B" }}>Analyzing</div>
        </div>
      </div>

      {/* Scan Steps */}
      <div className="w-full bg-white rounded-2xl p-4 mb-5" style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        {SCAN_STEPS.map((step, i) => {
          const done = steps[i];
          const active = !done && steps.length === i;
          return (
            <div key={i} className="flex items-center gap-3 py-2">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 transition-all"
                style={{
                  background: done ? "#DCFCE7" : active ? "#DBEAFE" : "#F1F5F9",
                  border: active ? "2px solid #2563EB" : "none",
                }}
              >
                {done ? (
                  <CheckCircle2 size={14} style={{ color: "#16A34A" }} />
                ) : active ? (
                  <div className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ background: "#2563EB" }} />
                ) : (
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#CBD5E1" }} />
                )}
              </div>
              <span
                className="text-sm font-medium"
                style={{ color: done ? "#15803D" : active ? "#2563EB" : "#94A3B8" }}
              >
                {step.label}
              </span>
              {done && <CheckCircle2 size={14} style={{ color: "#16A34A", marginLeft: "auto" }} />}
            </div>
          );
        })}
      </div>

      {/* Privacy note */}
      <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
        <Lock size={13} style={{ color: "#16A34A" }} />
        <span className="text-xs font-medium" style={{ color: "#15803D" }}>
          "Your photos never leave your device."
        </span>
      </div>
    </div>
  );
}

/* ── CONFIRM SCREEN ──────────────────────────────────────────── */
function ConfirmScreen({
  images,
  onToggle,
  onSelectAll,
  onDelete,
  selectedCount,
  selectedGB,
}: {
  images: typeof MOCK_IMAGES;
  onToggle: (id: number) => void;
  onSelectAll: () => void;
  onDelete: () => void;
  selectedCount: number;
  selectedGB: string;
}) {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 pt-4 pb-3 flex-shrink-0">
        <div className="text-xl font-bold mb-0.5" style={{ color: "#0D1B3E" }}>Review Files</div>
        <div className="text-sm" style={{ color: "#64748B" }}>Tap to deselect files you want to keep</div>
      </div>

      {/* Summary bar */}
      <div className="mx-6 mb-3 rounded-2xl px-4 py-3 flex items-center justify-between flex-shrink-0" style={{ background: "linear-gradient(135deg, #1E40AF, #2563EB)", boxShadow: "0 4px 20px rgba(37,99,235,0.3)" }}>
        <div>
          <div className="text-2xl font-bold text-white" style={{ letterSpacing: "-0.5px" }}>{selectedCount} files</div>
          <div className="text-xs text-blue-200">selected for removal</div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ color: "#6EE7B7", letterSpacing: "-0.5px" }}>{selectedGB} GB</div>
          <div className="text-xs text-blue-200">recoverable space</div>
        </div>
      </div>

      {/* Warning */}
      <div className="mx-6 mb-3 px-4 py-2.5 rounded-xl flex items-center gap-2.5 flex-shrink-0" style={{ background: "#FEF9C3", border: "1px solid #FEF08A" }}>
        <Shield size={14} style={{ color: "#CA8A04" }} />
        <span className="text-xs font-medium" style={{ color: "#92400E" }}>
          Nothing is deleted automatically. You have full control.
        </span>
      </div>

      {/* Image Grid */}
      <div className="flex-1 px-6 overflow-y-auto">
        <div className="grid grid-cols-3 gap-2 mb-3">
          {images.map((img) => (
            <button
              key={img.id}
              onClick={() => onToggle(img.id)}
              className="relative rounded-2xl overflow-hidden"
              style={{ aspectRatio: "1", boxShadow: img.selected ? `0 0 0 2.5px ${img.categoryColor}` : "none" }}
            >
              {/* Colored placeholder */}
              <div
                className="w-full h-full flex items-center justify-center"
                style={{
                  background: `hsl(${img.hue}, ${img.selected ? 60 : 20}%, ${img.selected ? 75 : 88}%)`,
                }}
              >
                <Image size={22} style={{ color: `hsl(${img.hue}, 50%, 45%)`, opacity: 0.7 }} />
              </div>
              {/* Overlay when selected */}
              {img.selected && (
                <div className="absolute inset-0 flex flex-col justify-between p-1.5" style={{ background: "rgba(0,0,0,0.08)" }}>
                  <div className="self-end w-5 h-5 rounded-full flex items-center justify-center" style={{ background: img.categoryColor }}>
                    <Check size={10} color="white" strokeWidth={3} />
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-white text-xs font-semibold leading-tight" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.5)", fontSize: 9 }}>
                      {img.category}
                    </span>
                    <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 8, textShadow: "0 1px 3px rgba(0,0,0,0.5)" }}>
                      {img.size}
                    </span>
                  </div>
                </div>
              )}
              {!img.selected && (
                <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full border-2 border-white" style={{ background: "rgba(255,255,255,0.5)" }}>
                  <X size={10} className="m-auto mt-0.5" style={{ color: "#64748B" }} />
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-2 pt-2 flex gap-2 flex-shrink-0">
        <button
          onClick={onSelectAll}
          className="flex-1 py-3.5 rounded-2xl font-semibold text-sm"
          style={{ background: "#EEF2FF", color: "#2563EB" }}
        >
          Select All
        </button>
        <button
          onClick={onDelete}
          className="flex-[2] py-3.5 rounded-2xl font-semibold text-white flex items-center justify-center gap-1.5 text-sm"
          style={{ background: "linear-gradient(135deg, #EF4444, #DC2626)", boxShadow: "0 4px 16px rgba(239,68,68,0.35)" }}
        >
          <Trash2 size={15} strokeWidth={2.5} />
          Delete {selectedCount} Files
        </button>
      </div>
    </div>
  );
}

/* ── RESULTS SCREEN ──────────────────────────────────────────── */
function ResultsScreen({ onFinish, onRescan }: { onFinish: () => void; onRescan: () => void }) {
  const [counted, setCounted] = useState(0);

  useEffect(() => {
    let n = 0;
    const iv = setInterval(() => {
      n += 7;
      if (n >= 412) { setCounted(412); clearInterval(iv); } else setCounted(n);
    }, 18);
    return () => clearInterval(iv);
  }, []);

  const stats = [
    { label: "Storage Freed", val: "3.8 GB", icon: HardDrive, color: "#10B981", bg: "#D1FAE5" },
    { label: "Files Removed", val: `${counted}`, icon: Trash2, color: "#2563EB", bg: "#DBEAFE" },
    { label: "Time Saved", val: "~4 hrs", icon: Clock, color: "#F59E0B", bg: "#FEF3C7" },
    { label: "Privacy Score", val: "100%", icon: Lock, color: "#8B5CF6", bg: "#EDE9FE" },
  ];

  return (
    <div className="h-full flex flex-col items-center px-6">
      {/* Illustration area */}
      <div className="flex flex-col items-center pt-6 pb-4">
        {/* Success illustration */}
        <div className="relative mb-3">
          <div className="w-28 h-28 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #D1FAE5, #DCFCE7)" }}>
            <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, #10B981, #059669)", boxShadow: "0 8px 32px rgba(16,185,129,0.4)" }}>
              <CheckCircle2 size={40} color="white" strokeWidth={2} />
            </div>
          </div>
          {/* Floating confetti dots */}
          {[
            { top: -8, left: 10, color: "#FCD34D", size: 8 },
            { top: 0, right: -8, color: "#2563EB", size: 6 },
            { bottom: 0, left: -10, color: "#F472B6", size: 7 },
            { bottom: -6, right: 12, color: "#A78BFA", size: 5 },
          ].map((dot, i) => (
            <div
              key={i}
              className="absolute rounded-full"
              style={{ width: dot.size, height: dot.size, background: dot.color, top: (dot as any).top, bottom: (dot as any).bottom, left: (dot as any).left, right: (dot as any).right }}
            />
          ))}
        </div>
        <h2 className="text-2xl font-bold text-center mb-1" style={{ color: "#0D1B3E", letterSpacing: "-0.5px" }}>
          All Clean! 🎉
        </h2>
        <p className="text-sm text-center" style={{ color: "#64748B" }}>
          Your device is optimized and your privacy is protected.
        </p>
      </div>

      {/* Stats grid */}
      <div className="w-full grid grid-cols-2 gap-3 mb-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl p-4" style={{ background: "#FFFFFF", boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2" style={{ background: s.bg }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div className="text-xl font-bold" style={{ color: s.color, letterSpacing: "-0.5px" }}>{s.val}</div>
            <div className="text-xs" style={{ color: "#94A3B8" }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Privacy confirmation */}
      <div className="w-full mb-4 px-4 py-3 rounded-2xl flex items-center gap-3" style={{ background: "linear-gradient(135deg, #F0FDF4, #DCFCE7)", border: "1px solid #BBF7D0" }}>
        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "#D1FAE5" }}>
          <Shield size={16} style={{ color: "#16A34A" }} />
        </div>
        <div>
          <div className="text-xs font-bold" style={{ color: "#15803D" }}>Privacy Confirmed</div>
          <div className="text-xs" style={{ color: "#4ADE80" }}>Zero data sent to servers. All AI ran on-device.</div>
        </div>
        <CheckCircle2 size={18} style={{ color: "#16A34A", marginLeft: "auto" }} />
      </div>

      {/* Buttons */}
      <div className="w-full flex gap-3">
        <button
          onClick={onRescan}
          className="flex-1 py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-1.5"
          style={{ background: "#EEF2FF", color: "#2563EB" }}
        >
          <RotateCcw size={14} strokeWidth={2.5} />
          Run Another
        </button>
        <button
          onClick={onFinish}
          className="flex-[2] py-3.5 rounded-2xl font-semibold text-white text-sm flex items-center justify-center gap-1.5"
          style={{ background: "linear-gradient(135deg, #2563EB, #1D4ED8)", boxShadow: "0 6px 24px rgba(37,99,235,0.35)" }}
        >
          <CheckCircle2 size={15} strokeWidth={2.5} />
          Finish
        </button>
      </div>
    </div>
  );
}

/* ── BOTTOM NAV ──────────────────────────────────────────────── */
function BottomNav({ active, onTab }: { active: NavTab; onTab: (t: NavTab) => void }) {
  const tabs: { id: NavTab; label: string; Icon: React.ElementType }[] = [
    { id: "home", label: "Home", Icon: Home },
    { id: "scan", label: "Scan", Icon: ScanLine },
    { id: "history", label: "History", Icon: History },
    { id: "settings", label: "Settings", Icon: Settings },
  ];

  return (
    <div
      className="flex items-center justify-around px-2 pt-2"
      style={{
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(12px)",
        borderTop: "1px solid rgba(37,99,235,0.08)",
        height: 60,
      }}
    >
      {tabs.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onTab(id)}
            className="flex flex-col items-center justify-center gap-0.5 flex-1 py-1 rounded-xl transition-all"
            style={{ minHeight: 44 }}
          >
            <div
              className="flex items-center justify-center rounded-xl transition-all"
              style={{
                width: isActive ? 44 : 28,
                height: 28,
                background: isActive ? "#DBEAFE" : "transparent",
              }}
            >
              <Icon size={18} style={{ color: isActive ? "#2563EB" : "#94A3B8" }} strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span
              className="text-xs font-medium transition-colors"
              style={{ color: isActive ? "#2563EB" : "#94A3B8", fontSize: 10 }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
