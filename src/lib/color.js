// CIEDE2000 perceptual color distance — gold standard for filament matching

export function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return [r, g, b];
}

export function rgbToLab(r, g, b) {
  let rr = r / 255, gg = g / 255, bb = b / 255;
  rr = rr > 0.04045 ? Math.pow((rr + 0.055) / 1.055, 2.4) : rr / 12.92;
  gg = gg > 0.04045 ? Math.pow((gg + 0.055) / 1.055, 2.4) : gg / 12.92;
  bb = bb > 0.04045 ? Math.pow((bb + 0.055) / 1.055, 2.4) : bb / 12.92;
  let x = (rr * 0.4124564 + gg * 0.3575761 + bb * 0.1804375) / 0.95047;
  let y = (rr * 0.2126729 + gg * 0.7151522 + bb * 0.0721750);
  let z = (rr * 0.0193339 + gg * 0.1191920 + bb * 0.9503041) / 1.08883;
  x = x > 0.008856 ? Math.pow(x, 1 / 3) : (7.787 * x) + 16 / 116;
  y = y > 0.008856 ? Math.pow(y, 1 / 3) : (7.787 * y) + 16 / 116;
  z = z > 0.008856 ? Math.pow(z, 1 / 3) : (7.787 * z) + 16 / 116;
  return [(116 * y) - 16, 500 * (x - y), 200 * (y - z)];
}

export function hexToLab(hex) {
  const [r, g, b] = hexToRgb(hex);
  return rgbToLab(r, g, b);
}

export function ciede2000(lab1, lab2) {
  const [L1, a1, b1] = lab1;
  const [L2, a2, b2] = lab2;
  const C1 = Math.sqrt(a1 * a1 + b1 * b1);
  const C2 = Math.sqrt(a2 * a2 + b2 * b2);
  const Cb = (C1 + C2) / 2;
  const G = 0.5 * (1 - Math.sqrt(Math.pow(Cb, 7) / (Math.pow(Cb, 7) + Math.pow(25, 7))));
  const a1p = a1 * (1 + G);
  const a2p = a2 * (1 + G);
  const C1p = Math.sqrt(a1p * a1p + b1 * b1);
  const C2p = Math.sqrt(a2p * a2p + b2 * b2);
  let h1p = Math.atan2(b1, a1p) * 180 / Math.PI;
  if (h1p < 0) h1p += 360;
  let h2p = Math.atan2(b2, a2p) * 180 / Math.PI;
  if (h2p < 0) h2p += 360;
  const dLp = L2 - L1;
  const dCp = C2p - C1p;
  let dhp;
  if (C1p * C2p === 0) dhp = 0;
  else if (Math.abs(h2p - h1p) <= 180) dhp = h2p - h1p;
  else if (h2p - h1p > 180) dhp = h2p - h1p - 360;
  else dhp = h2p - h1p + 360;
  const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin(dhp * Math.PI / 360);
  const Lbp = (L1 + L2) / 2;
  const Cbp = (C1p + C2p) / 2;
  let Hbp;
  if (C1p * C2p === 0) Hbp = h1p + h2p;
  else if (Math.abs(h1p - h2p) <= 180) Hbp = (h1p + h2p) / 2;
  else if (h1p + h2p < 360) Hbp = (h1p + h2p + 360) / 2;
  else Hbp = (h1p + h2p - 360) / 2;
  const T = 1 - 0.17 * Math.cos((Hbp - 30) * Math.PI / 180) + 0.24 * Math.cos(2 * Hbp * Math.PI / 180)
    + 0.32 * Math.cos((3 * Hbp + 6) * Math.PI / 180) - 0.20 * Math.cos((4 * Hbp - 63) * Math.PI / 180);
  const SL = 1 + 0.015 * Math.pow(Lbp - 50, 2) / Math.sqrt(20 + Math.pow(Lbp - 50, 2));
  const SC = 1 + 0.045 * Cbp;
  const SH = 1 + 0.015 * Cbp * T;
  const RT = -2 * Math.sqrt(Math.pow(Cbp, 7) / (Math.pow(Cbp, 7) + Math.pow(25, 7)))
    * Math.sin((60 * Math.exp(-Math.pow((Hbp - 275) / 25, 2))) * Math.PI / 180);
  return Math.sqrt(
    Math.pow(dLp / SL, 2) + Math.pow(dCp / SC, 2) + Math.pow(dHp / SH, 2)
    + RT * (dCp / SC) * (dHp / SH)
  );
}

// Find best assignment of print colors → inventory slots
export function findBestMatch(printColorHexes, inventoryHexes) {
  const activeSlotsHexes = inventoryHexes.filter(Boolean);
  if (activeSlotsHexes.length === 0 || printColorHexes.length > activeSlotsHexes.length) {
    return { score: Infinity, assignments: [] };
  }

  const pLabs = printColorHexes.map(hexToLab);
  const iLabs = activeSlotsHexes.map(hexToLab);

  // Compute all pairwise distances
  const pairs = [];
  for (let pi = 0; pi < pLabs.length; pi++) {
    for (let ii = 0; ii < iLabs.length; ii++) {
      pairs.push({ pi, ii, dE: ciede2000(pLabs[pi], iLabs[ii]) });
    }
  }
  pairs.sort((a, b) => a.dE - b.dE);

  // Greedy assignment (optimal for most practical cases)
  const usedP = new Set();
  const usedI = new Set();
  const assignments = [];

  for (const { pi, ii, dE } of pairs) {
    if (usedP.has(pi) || usedI.has(ii)) continue;
    assignments.push({ printIdx: pi, invIdx: ii, deltaE: dE, printHex: printColorHexes[pi], invHex: activeSlotsHexes[ii] });
    usedP.add(pi);
    usedI.add(ii);
    if (usedP.size === pLabs.length) break;
  }

  if (usedP.size < pLabs.length) return { score: Infinity, assignments: [] };

  const avgDeltaE = assignments.reduce((s, a) => s + a.deltaE, 0) / assignments.length;
  return { score: avgDeltaE, assignments };
}

export function getMatchQuality(avgDeltaE) {
  if (avgDeltaE < 5) return { label: 'Perfect', cls: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' };
  if (avgDeltaE < 12) return { label: 'Great', cls: 'text-lime-400 bg-lime-400/10 border-lime-400/20' };
  if (avgDeltaE < 20) return { label: 'Good', cls: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' };
  if (avgDeltaE < 30) return { label: 'Close', cls: 'text-orange-400 bg-orange-400/10 border-orange-400/20' };
  return { label: 'Loose', cls: 'text-red-400 bg-red-400/10 border-red-400/20' };
}

export function isLightColor(hex) {
  return hexToLab(hex)[0] > 65;
}
