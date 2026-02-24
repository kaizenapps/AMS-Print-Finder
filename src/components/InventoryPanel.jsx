import { useState, useRef, useEffect } from 'react';
import { BAMBU_PRESETS, QUICK_PALETTES } from '../data/presets';
import { isLightColor } from '../lib/color';

export default function InventoryPanel({
  inventory, amsSlots, onAddToInventory, onRemoveFromInventory,
  onLoadSlot, onClearSlot, onLoadQuickPalette,
}) {
  const [showAddPicker, setShowAddPicker] = useState(false);
  const [presetCat, setPresetCat] = useState('PLA Basic');
  const [customHex, setCustomHex] = useState('#000000');
  const [customName, setCustomName] = useState('');
  const [dragSlot, setDragSlot] = useState(null);
  const pickerRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target)) setShowAddPicker(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const presets = BAMBU_PRESETS[presetCat] || BAMBU_PRESETS['Common'];

  return (
    <div className="glass rounded-2xl p-4 mb-0">
      {/* Quick palettes row */}
      <div className="flex items-center gap-2 flex-wrap mb-4">
        <span className="text-[10px] text-white/25 uppercase tracking-wider font-semibold mr-1">Quick Load:</span>
        {QUICK_PALETTES.map((p, i) => (
          <button key={i} onClick={() => onLoadQuickPalette(p.colors)}
            className="flex items-center gap-1 bg-white/[0.04] border border-white/[0.08] rounded-lg px-2 py-1 hover:bg-white/[0.08] transition-colors">
            {p.colors.map((c, ci) => (
              <div key={ci} className="w-3 h-3 rounded-sm border border-white/10" style={{ background: c }} />
            ))}
            <span className="text-[10px] text-white/40 ml-1">{p.name}</span>
          </button>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* AMS Unit — 4 slots */}
        <div className="flex-shrink-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">AMS Loaded</span>
            <span className="text-[9px] text-white/20 bg-white/[0.04] px-2 py-0.5 rounded">
              {amsSlots.filter(Boolean).length}/4
            </span>
          </div>
          <div className="flex gap-3">
            {[0, 1, 2, 3].map(i => (
              <AMSSlot
                key={i}
                index={i}
                hex={amsSlots[i]}
                inventory={inventory}
                onLoad={(hex) => onLoadSlot(i, hex)}
                onClear={() => onClearSlot(i)}
              />
            ))}
          </div>
        </div>

        {/* Inventory */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">My Filaments</span>
            <span className="text-[9px] text-white/20 bg-white/[0.04] px-2 py-0.5 rounded">
              {inventory.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5 items-center">
            {inventory.map((fil, i) => (
              <div key={fil.hex} className="group relative">
                <button
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', fil.hex);
                  }}
                  className="w-8 h-8 rounded-lg border border-white/10 hover:border-white/25 transition-all hover:scale-110 cursor-grab active:cursor-grabbing"
                  style={{ background: fil.hex }}
                  title={`${fil.name} (${fil.hex}) — drag to AMS slot`}
                />
                <button
                  onClick={() => onRemoveFromInventory(fil.hex)}
                  className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-red-500/80 text-white text-[8px] leading-none flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  title="Remove from inventory"
                >
                  ×
                </button>
              </div>
            ))}

            {/* Add button */}
            <div className="relative" ref={pickerRef}>
              <button
                onClick={() => setShowAddPicker(!showAddPicker)}
                className="w-8 h-8 rounded-lg border-2 border-dashed border-white/15 hover:border-amber-500/40 text-white/25 hover:text-amber-400 flex items-center justify-center transition-colors text-sm"
                title="Add filament to inventory"
              >
                +
              </button>

              {showAddPicker && (
                <div className="absolute top-full left-0 mt-2 z-50 bg-surface-3 border border-white/10 rounded-xl p-4 w-72 shadow-2xl shadow-black/50">
                  <div className="flex items-center gap-2 mb-3">
                    <select value={presetCat} onChange={e => setPresetCat(e.target.value)}
                      className="flex-1 bg-white/[0.06] border border-white/10 rounded-md text-[11px] text-white px-2 py-1 cursor-pointer">
                      {Object.keys(BAMBU_PRESETS).map(k => <option key={k} value={k} className="bg-surface-3">{k}</option>)}
                    </select>
                  </div>
                  <div className="grid grid-cols-6 gap-1.5 mb-3">
                    {presets.map((p, i) => (
                      <button key={i} onClick={() => { onAddToInventory(p.hex, p.name); }}
                        className="w-9 h-9 rounded-lg border border-white/10 hover:border-amber-500/50 hover:scale-110 transition-all"
                        style={{ background: p.hex }}
                        title={p.name}
                      />
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <input type="color" value={customHex} onChange={e => setCustomHex(e.target.value)}
                      className="w-9 h-9 rounded-lg border-none cursor-pointer bg-transparent" />
                    <input type="text" placeholder="Name" value={customName}
                      onChange={e => setCustomName(e.target.value)}
                      className="flex-1 bg-white/[0.06] border border-white/10 rounded-md text-xs text-white px-2 py-1 placeholder:text-white/20" />
                    <button onClick={() => {
                      onAddToInventory(customHex, customName || customHex);
                      setCustomName('');
                    }}
                      className="px-2 py-1 text-[10px] font-semibold bg-amber-500/20 text-amber-400 rounded-md hover:bg-amber-500/30 transition-colors">
                      Add
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AMSSlot({ index, hex, inventory, onLoad, onClear }) {
  const [showPicker, setShowPicker] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setShowPicker(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <div className="flex flex-col items-center gap-1">
        <span className="text-[9px] font-bold text-white/25 uppercase tracking-widest">
          {index + 1}
        </span>
        <button
          onClick={() => setShowPicker(!showPicker)}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const droppedHex = e.dataTransfer.getData('text/plain');
            if (droppedHex) onLoad(droppedHex);
          }}
          className={`w-12 h-12 rounded-xl transition-all ${
            hex
              ? 'border-2 border-white/15 hover:border-amber-500/40 shadow-lg'
              : 'border-2 border-dashed border-white/20 hover:border-amber-500/30'
          } ${showPicker ? 'ring-2 ring-amber-500/40 scale-105' : ''}`}
          style={hex ? { background: hex } : {}}
        >
          {!hex && <span className="text-white/20 text-xs">+</span>}
        </button>
        {hex && (
          <button onClick={(e) => { e.stopPropagation(); onClear(); }}
            className="text-[8px] text-white/20 hover:text-red-400 transition-colors">
            eject
          </button>
        )}
      </div>

      {showPicker && (
        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 bg-surface-3 border border-white/10 rounded-xl p-3 w-48 shadow-2xl shadow-black/50">
          <p className="text-[9px] text-white/30 mb-2 text-center">Pick from inventory:</p>
          {inventory.length === 0 ? (
            <p className="text-[10px] text-white/20 text-center py-2">No filaments yet. Add some first →</p>
          ) : (
            <div className="grid grid-cols-5 gap-1.5">
              {inventory.map(fil => (
                <button key={fil.hex} onClick={() => { onLoad(fil.hex); setShowPicker(false); }}
                  className="w-7 h-7 rounded-md border border-white/10 hover:border-amber-500/50 hover:scale-110 transition-all"
                  style={{ background: fil.hex }}
                  title={fil.name}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
