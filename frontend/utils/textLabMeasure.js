// This helper builds device metrics, line measurements, and styles for the temporary text lab.
// It uses Platform, PixelRatio, Dimensions, and StyleSheet with zero permissions or UI copy.
// Used only by app/textlab.jsx and components/TextLabMore.jsx during runtime diagnostic checks.

import { Dimensions, PixelRatio, Platform, StyleSheet } from 'react-native';

export function getDeviceSummary(language) {
  const win = Dimensions.get('window');
  const scale = Number(PixelRatio.getFontScale().toFixed(2));
  const w = Math.round(win.width);
  const h = Math.round(win.height);
  return `platform=${Platform.OS} version=${Platform.Version} fontScale=${scale} window=${w}x${h} lang=${language}`;
}

export function roundDim(value) {
  return typeof value === 'number' ? Math.round(value * 10) / 10 : '?';
}

export function formatMeasure(entry) {
  if (!entry) return 'lines=? width=? height=? ||';
  const count = Array.isArray(entry.lines) ? entry.lines.length : '?';
  const linePart = Array.isArray(entry.lines)
    ? `|${entry.lines.join('|')}|`
    : '||';
  return `lines=${count} width=${entry.w ?? '?'} height=${entry.h ?? '?'} ${linePart}`;
}

export function buildLabReport(deviceLine, rows) {
  const body = rows.map(([caption, line]) => `${caption}\n  ${line}`);
  return [deviceLine, ...body].join('\n');
}

export function makeTextLabStyles(c, lineH) {
  return StyleSheet.create({
    title: { fontSize: 16, fontWeight: '700', color: c.ink },
    dev: { marginTop: 6, fontSize: 12, color: c.muted },
    copy: { marginTop: 10 },
    stretch: { alignItems: 'stretch' },
    oldBtn: {
      minHeight: 48,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      paddingHorizontal: 20,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
    },
    oldTxt: { color: c.primary, textAlign: 'center', flexShrink: 1 },
    v6: { fontSize: 16, fontWeight: '700', color: c.ink },
    v7: { fontSize: 16, fontWeight: '700', lineHeight: lineH, color: c.ink },
    v8: { fontSize: 16, fontFamily: 'sans-serif-medium', color: c.ink },
    v9: {
      fontSize: 16,
      fontWeight: '700',
      includeFontPadding: false,
      color: c.ink,
    },
  });
}
