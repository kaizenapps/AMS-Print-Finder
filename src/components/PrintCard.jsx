import { useState } from 'react';
import { getMatchQuality } from '../lib/color';

export default function PrintCard({ print, matchResult, amsSlots }) {
  const quality = getMatchQuality(matchResult.score);
  const [imgError, setImgError] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const sourceLabel = print.source === 'makerworld' ? 'MakerWorld' : 'Printables';
  const sourceIcon = print.source === 'makerworld' ? '🟢' : '🟠';

  // Build OG image proxy URL — these sites expose og:image which we can try
  // MakerWorld images: makerworld.bblmw.com/makerworld/model/...
  // For now, we show a color-strip placeholder and let users click to preview
  const hasThumbnail = print.thumbnail_url && !imgError;

  return (
    <>
      <div
        className="glass rounded-2xl overflow-hidden hover:border-white/[0.12] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-black/20 transition-all duration-200 cursor-pointer group"
        onClick={() => setShowPreview(true)}
      >
        {/* Color strip */}
        <div className="flex h-1.5">
          {print.colors.map((c, i) => (
            <div key={i} className="flex-1" style={{ background: c.hex }} />
          ))}
        </div>

        {/* Thumbnail area */}
        {hasThumbnail ? (
          <div className="h-32 bg-surface-2 overflow-hidden">
            <img
              src={print.thumbnail_url}
              alt={print.title}
              className="w-full h-full object-cover"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          </div>
        ) : (
          <div className="h-20 bg-gradient-to-br from-surface-2 to-surface-3 flex items-center justify-center relative overflow-hidden">
            {/* Abstract color art from print colors */}
            <div className="absolute inset-0 opacity-20">
              {print.colors.map((c, i) => (
                <div
                  key={i}
                  className="absolute rounded-full blur-2xl"
                  style={{
                    background: c.hex,
                    width: '60%',
                    height: '60%',
                    left: `${(i * 30) + 10}%`,
                    top: `${(i * 20)}%`,
                  }}
                />
              ))}
            </div>
            <span className="text-xs text-white/20 z-10">Click to preview →</span>
          </div>
        )}

        <div className="p-3.5">
          {/* Header */}
          <div className="flex justify-between items-start gap-2 mb-2.5">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-white leading-tight truncate group-hover:text-amber-200 transition-colors">
                {print.title}
              </h3>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-[10px]">{sourceIcon}</span>
                <span className="text-[10px] font-medium text-white/35 uppercase tracking-wide">
                  {sourceLabel}
                </span>
                <span className="text-white/10">·</span>
                <span className="text-[10px] text-white/25">{print.category}</span>
              </div>
            </div>

            {/* Match badge */}
            <div className={`flex-shrink-0 px-2 py-1 rounded-lg border text-center ${quality.cls}`}>
              <div className="text-[10px] font-bold leading-none">{quality.label}</div>
              <div className="text-[8px] opacity-60 mt-0.5 font-mono">ΔE {matchResult.score.toFixed(1)}</div>
            </div>
          </div>

          {/* Color mapping */}
          <div className="flex flex-wrap gap-1 mb-2.5">
            {print.colors.map((printColor, i) => {
              const assignment = matchResult.assignments.find(a => a.printIdx === i);
              return (
                <div key={i} className="flex items-center gap-1 bg-white/[0.03] rounded px-1.5 py-1">
                  <div className="w-3.5 h-3.5 rounded border border-white/15" style={{ background: printColor.hex }}
                    title={`Needs: ${printColor.color_name || printColor.hex}`} />
                  <span className="text-[9px] text-white/20">→</span>
                  <div className="w-3.5 h-3.5 rounded border border-white/15"
                    style={{ background: assignment?.invHex || '#222' }}
                    title={`Using: ${assignment?.invHex || 'none'}`} />
                  {assignment && (
                    <span className={`text-[8px] font-mono ${
                      assignment.deltaE < 5 ? 'text-emerald-400' :
                      assignment.deltaE < 15 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {assignment.deltaE < 1 ? '✓' : assignment.deltaE.toFixed(0)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Stats */}
          <div className="flex gap-3 text-[10px] text-white/25">
            <span>↓ {formatNum(print.downloads)}</span>
            <span>♥ {formatNum(print.likes)}</span>
            <span>{print.colors.length} color{print.colors.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
      </div>

      {/* Preview modal */}
      {showPreview && (
        <PreviewModal
          print={print}
          matchResult={matchResult}
          quality={quality}
          onClose={() => setShowPreview(false)}
        />
      )}
    </>
  );
}

function PreviewModal({ print, matchResult, quality, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}>
      <div className="bg-surface-2 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={e => e.stopPropagation()}>
        {/* iframe preview of the actual page */}
        <div className="relative bg-surface-3 rounded-t-2xl overflow-hidden" style={{ height: '400px' }}>
          <iframe
            src={print.url}
            title={print.title}
            className="w-full h-full border-0"
            sandbox="allow-scripts allow-same-origin"
            loading="lazy"
          />
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-surface-2 via-transparent to-transparent" />
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-bold text-white">{print.title}</h2>
              <p className="text-xs text-white/30 mt-0.5">
                {print.source === 'makerworld' ? 'MakerWorld' : 'Printables'} · {print.category}
              </p>
            </div>
            <div className={`px-3 py-1.5 rounded-lg border ${quality.cls}`}>
              <span className="text-xs font-bold">{quality.label}</span>
              <span className="text-[10px] opacity-60 ml-1">ΔE {matchResult.score.toFixed(1)}</span>
            </div>
          </div>

          {/* Color mapping detail */}
          <div className="mb-4">
            <h3 className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">Color Mapping</h3>
            <div className="grid grid-cols-2 gap-2">
              {print.colors.map((c, i) => {
                const a = matchResult.assignments.find(x => x.printIdx === i);
                return (
                  <div key={i} className="flex items-center gap-2 bg-white/[0.03] rounded-lg p-2">
                    <div className="w-6 h-6 rounded-md border border-white/15" style={{ background: c.hex }} />
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] text-white/50 truncate">{c.color_name || c.hex}</p>
                    </div>
                    <span className="text-[9px] text-white/20">→</span>
                    <div className="w-6 h-6 rounded-md border border-white/15"
                      style={{ background: a?.invHex || '#222' }} />
                    {a && (
                      <span className={`text-[10px] font-mono ${
                        a.deltaE < 5 ? 'text-emerald-400' : a.deltaE < 15 ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        ΔE {a.deltaE.toFixed(1)}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-3">
            <a href={print.url} target="_blank" rel="noopener noreferrer"
              className="flex-1 text-center py-2.5 rounded-lg bg-amber-500 text-surface-0 text-sm font-bold hover:bg-amber-400 transition-colors">
              Open on {print.source === 'makerworld' ? 'MakerWorld' : 'Printables'} ↗
            </a>
            <button onClick={onClose}
              className="px-5 py-2.5 rounded-lg bg-white/[0.06] text-white/60 text-sm hover:bg-white/[0.1] transition-colors">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function formatNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k';
  return String(n);
}
