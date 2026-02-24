import { useState } from 'react';
import { CATEGORIES } from '../data/presets';

export default function SubmitModal({ onClose, onSubmitted }) {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState('Other');
  const [colors, setColors] = useState([{ hex: '#000000', name: '' }]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const addColor = () => {
    if (colors.length >= 4) return;
    setColors([...colors, { hex: '#000000', name: '' }]);
  };

  const removeColor = (i) => {
    if (colors.length <= 1) return;
    setColors(colors.filter((_, idx) => idx !== i));
  };

  const updateColor = (i, field, value) => {
    setColors(colors.map((c, idx) => idx === i ? { ...c, [field]: value } : c));
  };

  const handleSubmit = async () => {
    setError('');
    if (!title.trim()) return setError('Title is required');
    if (!url.trim()) return setError('URL is required');
    if (!url.includes('makerworld.com') && !url.includes('printables.com')) {
      return setError('URL must be from makerworld.com or printables.com');
    }
    if (colors.some(c => !/^#[0-9a-fA-F]{6}$/i.test(c.hex))) {
      return setError('All colors must have valid hex codes');
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), url: url.trim(), colors, category }),
      });
      const json = await res.json();
      if (!json.success) {
        setError(json.error || 'Submission failed');
        setSubmitting(false);
        return;
      }
      setSuccess(true);
      onSubmitted();
      setTimeout(() => onClose(), 2000);
    } catch (e) {
      setError('Network error — the API may not be connected yet. Prints work once deployed with D1.');
    }
    setSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}>
      <div className="bg-surface-2 border border-white/10 rounded-2xl max-w-lg w-full shadow-2xl"
        onClick={e => e.stopPropagation()}>
        <div className="p-5">
          <h2 className="text-lg font-bold text-white mb-1">Add a Multicolor Print</h2>
          <p className="text-xs text-white/30 mb-5">
            Help grow the database! Add prints from MakerWorld or Printables with their filament colors.
            <span className="text-white/20 ml-1">(Max 5 submissions per hour)</span>
          </p>

          {success ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-3">✅</div>
              <p className="text-sm text-emerald-400 font-semibold">Print added successfully!</p>
            </div>
          ) : (
            <>
              {/* Title */}
              <label className="block mb-3">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Title</span>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)}
                  placeholder="e.g. Articulated Crystal Dragon"
                  maxLength={200}
                  className="mt-1 w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-amber-500/30" />
              </label>

              {/* URL */}
              <label className="block mb-3">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">URL</span>
                <input type="url" value={url} onChange={e => setUrl(e.target.value)}
                  placeholder="https://makerworld.com/en/models/..."
                  className="mt-1 w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-amber-500/30" />
              </label>

              {/* Category */}
              <label className="block mb-4">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Category</span>
                <select value={category} onChange={e => setCategory(e.target.value)}
                  className="mt-1 w-full bg-white/[0.04] border border-white/[0.08] rounded-lg px-3 py-2 text-sm text-white cursor-pointer">
                  {CATEGORIES.filter(c => c !== 'All').map(c => (
                    <option key={c} value={c} className="bg-surface-3">{c}</option>
                  ))}
                </select>
              </label>

              {/* Colors */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">
                    Filament Colors ({colors.length}/4)
                  </span>
                  {colors.length < 4 && (
                    <button onClick={addColor}
                      className="text-[10px] text-amber-400 hover:text-amber-300 transition-colors">
                      + Add color
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  {colors.map((c, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input type="color" value={c.hex}
                        onChange={e => updateColor(i, 'hex', e.target.value)}
                        className="w-9 h-9 rounded-lg border-none cursor-pointer bg-transparent flex-shrink-0" />
                      <input type="text" value={c.hex}
                        onChange={e => updateColor(i, 'hex', e.target.value)}
                        className="w-24 bg-white/[0.04] border border-white/[0.08] rounded-md px-2 py-1.5 text-xs text-white font-mono" />
                      <input type="text" value={c.name}
                        onChange={e => updateColor(i, 'name', e.target.value)}
                        placeholder="Color name"
                        className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-md px-2 py-1.5 text-xs text-white placeholder:text-white/20" />
                      {colors.length > 1 && (
                        <button onClick={() => removeColor(i)}
                          className="w-7 h-7 rounded-md bg-red-500/10 text-red-400 text-xs hover:bg-red-500/20 transition-colors flex items-center justify-center flex-shrink-0">
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-xs text-red-400">
                  {error}
                </div>
              )}

              <div className="flex gap-3">
                <button onClick={handleSubmit} disabled={submitting}
                  className="flex-1 py-2.5 rounded-lg bg-amber-500 text-surface-0 text-sm font-bold hover:bg-amber-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                  {submitting ? 'Submitting...' : 'Submit Print'}
                </button>
                <button onClick={onClose}
                  className="px-5 py-2.5 rounded-lg bg-white/[0.06] text-white/60 text-sm hover:bg-white/[0.1] transition-colors">
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
