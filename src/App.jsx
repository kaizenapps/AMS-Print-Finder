import { useState, useMemo, useCallback, useEffect } from 'react';
import { findBestMatch, getMatchQuality } from './lib/color';
import { BAMBU_PRESETS, QUICK_PALETTES, CATEGORIES } from './data/presets';
import { SEED_PRINTS } from './data/seed';
import InventoryPanel from './components/InventoryPanel';
import PrintCard from './components/PrintCard';
import SubmitModal from './components/SubmitModal';

const SOURCES = ['All', 'MakerWorld', 'Printables'];

export default function App() {
  // Inventory: user's full filament collection (unlimited)
  const [inventory, setInventory] = useState(() => {
    try {
      const saved = localStorage.getItem('ams-inventory');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  // AMS loaded: currently loaded 4 slots (picked from inventory)
  const [amsSlots, setAmsSlots] = useState([null, null, null, null]);

  const [prints, setPrints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterSource, setFilterSource] = useState('All');
  const [maxDeltaE, setMaxDeltaE] = useState(30);
  const [sortBy, setSortBy] = useState('match');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSubmit, setShowSubmit] = useState(false);

  // Persist inventory
  useEffect(() => {
    localStorage.setItem('ams-inventory', JSON.stringify(inventory));
  }, [inventory]);

  // Load prints from API or fallback to seed
  useEffect(() => {
    async function loadPrints() {
      try {
        const res = await fetch('/api/prints');
        if (res.ok) {
          const json = await res.json();
          if (json.success && json.data.length > 0) {
            setPrints(json.data);
            setLoading(false);
            return;
          }
        }
      } catch (e) {
        // API unavailable, use seed data
      }
      setPrints(SEED_PRINTS);
      setLoading(false);
    }
    loadPrints();
  }, []);

  const activeSlots = amsSlots.filter(Boolean);

  const results = useMemo(() => {
    if (activeSlots.length === 0) return [];

    return prints
      .map(print => {
        const printHexes = print.colors.map(c => c.hex);
        const matchResult = findBestMatch(printHexes, amsSlots);
        return { print, matchResult };
      })
      .filter(({ matchResult }) => matchResult.score !== Infinity && matchResult.score <= maxDeltaE)
      .filter(({ print }) => filterCategory === 'All' || print.category === filterCategory)
      .filter(({ print }) => {
        if (filterSource === 'All') return true;
        return print.source === filterSource.toLowerCase();
      })
      .filter(({ print }) => {
        if (!searchQuery) return true;
        const q = searchQuery.toLowerCase();
        return print.title.toLowerCase().includes(q)
          || print.category.toLowerCase().includes(q)
          || print.colors.some(c => c.color_name?.toLowerCase().includes(q));
      })
      .sort((a, b) => {
        if (sortBy === 'match') return a.matchResult.score - b.matchResult.score;
        if (sortBy === 'popular') return b.print.downloads - a.print.downloads;
        if (sortBy === 'likes') return b.print.likes - a.print.likes;
        if (sortBy === 'colors') return a.print.colors.length - b.print.colors.length;
        return 0;
      });
  }, [amsSlots, prints, filterCategory, filterSource, maxDeltaE, sortBy, searchQuery, activeSlots.length]);

  const addToInventory = useCallback((hex, name) => {
    setInventory(prev => {
      if (prev.some(f => f.hex.toUpperCase() === hex.toUpperCase())) return prev;
      return [...prev, { hex: hex.toUpperCase(), name: name || hex }];
    });
  }, []);

  const removeFromInventory = useCallback((hex) => {
    setInventory(prev => prev.filter(f => f.hex !== hex));
    setAmsSlots(prev => prev.map(s => s === hex ? null : s));
  }, []);

  const loadSlot = useCallback((slotIdx, hex) => {
    setAmsSlots(prev => {
      const next = [...prev];
      next[slotIdx] = hex;
      return next;
    });
  }, []);

  const clearSlot = useCallback((slotIdx) => {
    setAmsSlots(prev => {
      const next = [...prev];
      next[slotIdx] = null;
      return next;
    });
  }, []);

  const loadQuickPalette = useCallback((colors) => {
    // Add colors to inventory if not there
    colors.forEach(hex => {
      const preset = Object.values(BAMBU_PRESETS).flat().find(p => p.hex === hex);
      addToInventory(hex, preset?.name || hex);
    });
    setAmsSlots(colors);
  }, [addToInventory]);

  const handlePrintSubmitted = useCallback(() => {
    // Refresh prints from API
    fetch('/api/prints')
      .then(r => r.json())
      .then(json => {
        if (json.success && json.data.length > 0) setPrints(json.data);
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-surface-0 text-white font-sans">
      {/* Header */}
      <header className="border-b border-white/[0.04] bg-gradient-to-b from-amber-500/[0.04] to-transparent">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-0">
          {/* Title row */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center text-lg shadow-lg shadow-amber-500/20">
                🎨
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-amber-300 bg-clip-text text-transparent tracking-tight">
                  AMS Color Match
                </h1>
                <p className="text-[11px] text-white/30 tracking-wide">
                  Find multicolor prints for your loaded filaments
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowSubmit(true)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"
            >
              + Add Print
            </button>
          </div>

          {/* Inventory + AMS Panel */}
          <InventoryPanel
            inventory={inventory}
            amsSlots={amsSlots}
            onAddToInventory={addToInventory}
            onRemoveFromInventory={removeFromInventory}
            onLoadSlot={loadSlot}
            onClearSlot={clearSlot}
            onLoadQuickPalette={loadQuickPalette}
          />

          {/* Filters */}
          <div className="flex items-center gap-2 flex-wrap py-4">
            <input
              type="text"
              placeholder="Search prints..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 min-w-[160px] bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/25 focus:outline-none focus:border-amber-500/30"
            />
            <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}
              className="bg-white/[0.04] border border-white/[0.08] rounded-lg text-xs text-white px-3 py-2 cursor-pointer">
              {CATEGORIES.map(c => <option key={c} value={c} className="bg-surface-3">{c}</option>)}
            </select>
            <select value={filterSource} onChange={e => setFilterSource(e.target.value)}
              className="bg-white/[0.04] border border-white/[0.08] rounded-lg text-xs text-white px-3 py-2 cursor-pointer">
              {SOURCES.map(s => <option key={s} value={s} className="bg-surface-3">{s}</option>)}
            </select>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="bg-white/[0.04] border border-white/[0.08] rounded-lg text-xs text-white px-3 py-2 cursor-pointer">
              <option value="match" className="bg-surface-3">Best Match</option>
              <option value="popular" className="bg-surface-3">Most Downloads</option>
              <option value="likes" className="bg-surface-3">Most Liked</option>
              <option value="colors" className="bg-surface-3">Fewest Colors</option>
            </select>
            <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-1.5">
              <span className="text-[10px] text-white/40 whitespace-nowrap">ΔE</span>
              <input type="range" min={5} max={50} value={maxDeltaE}
                onChange={e => setMaxDeltaE(Number(e.target.value))}
                className="w-16 accent-amber-500" />
              <span className="text-[10px] text-white/50 font-mono w-5">{maxDeltaE}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Results */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
        {loading ? (
          <div className="text-center py-20 text-white/30">
            <div className="text-4xl mb-4 animate-pulse">⏳</div>
            <p className="text-sm">Loading prints...</p>
          </div>
        ) : activeSlots.length === 0 ? (
          <div className="text-center py-20 text-white/30">
            <div className="text-5xl mb-4">🎯</div>
            <h2 className="text-lg font-semibold text-white/50 mb-2">Load your AMS to get started</h2>
            <p className="text-sm max-w-md mx-auto">
              Add filaments to your inventory, then load them into AMS slots. Or use a quick palette above.
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="text-center py-20 text-white/30">
            <div className="text-5xl mb-4">🔍</div>
            <h2 className="text-lg font-semibold text-white/50 mb-2">No matching prints found</h2>
            <p className="text-sm">Try increasing the ΔE tolerance or adjusting your colors</p>
          </div>
        ) : (
          <>
            <p className="text-xs text-white/30 mb-4">
              {results.length} print{results.length !== 1 ? 's' : ''} matching your {activeSlots.length} color{activeSlots.length !== 1 ? 's' : ''}
              {filterCategory !== 'All' && ` in ${filterCategory}`}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map(({ print, matchResult }) => (
                <PrintCard key={print.id} print={print} matchResult={matchResult} amsSlots={amsSlots} />
              ))}
            </div>
          </>
        )}

        {/* Footer */}
        <footer className="mt-16 pt-6 border-t border-white/[0.04] text-center pb-8">
          <p className="text-[11px] text-white/20 mb-1">
            Color matching uses CIEDE2000 (ΔE) — perceptually accurate color distance
          </p>
          <p className="text-[10px] text-white/15 mb-4">
            ΔE &lt; 5 = Perfect · &lt; 12 = Great · &lt; 20 = Good · &lt; 30 = Close
          </p>
          <p className="text-[11px] text-white/20">
            Powered by{' '}
            <a href="https://kaizenapps.com" target="_blank" rel="noopener noreferrer"
              className="font-semibold text-amber-400/60 hover:text-amber-400 transition-colors">
              Kaizen Apps
            </a>
            {' '}(
            <a href="https://kaizenapps.com" target="_blank" rel="noopener noreferrer"
              className="text-amber-400/40 hover:text-amber-400 transition-colors underline underline-offset-2">
              KaizenApps.com
            </a>
            )
          </p>
          <p className="text-[10px] text-white/10 mt-1">
            {prints.length} prints in database
          </p>
        </footer>
      </main>

      {showSubmit && (
        <SubmitModal onClose={() => setShowSubmit(false)} onSubmitted={handlePrintSubmitted} />
      )}
    </div>
  );
}
