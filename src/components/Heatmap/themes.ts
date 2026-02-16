import type { CSSProperties } from 'react';

export interface HeatmapTheme {
  /** Theme identifier */
  name: string;
  /** Color gradient for cells (2+ hex colors) */
  colorRange: string[];
  /** Background color of the chart area */
  backgroundColor: string;
  /** Cell border/stroke color */
  stroke: string;
  /** Cell border width */
  strokeWidth: number;
  /** Cell border radius */
  cellBorderRadius: number;
  /** Title color */
  titleColor: string;
  /** Axis label color */
  labelColor: string;
  /** Cell label color */
  cellLabelColor: string;
  /** Cell label text-shadow */
  cellLabelShadow: string;
  /** Cell hover outline color */
  hoverOutlineColor: string;
  /** Tooltip background */
  tooltipBackground: string;
  /** Tooltip border color */
  tooltipBorder: string;
  /** Tooltip text color */
  tooltipColor: string;
  /** Tooltip shadow */
  tooltipShadow: string;
  /** Gradient legend bar border color */
  legendBarBorder: string;
  /** Legend label color */
  legendLabelColor: string;
  /** Font family override */
  fontFamily: string;
  /** Additional container styles */
  containerStyle?: CSSProperties;
}

// ─── 1. Ocean Breeze ─────────────────────────────────────────────
export const oceanBreezeTheme: HeatmapTheme = {
  name: 'Ocean Breeze',
  colorRange: ['#023858', '#045a8d', '#0570b0', '#3690c0', '#74a9cf', '#a6bddb', '#d0d1e6', '#f1eef6'],
  backgroundColor: '#f0f4f8',
  stroke: '#e2e8f0',
  strokeWidth: 2,
  cellBorderRadius: 4,
  titleColor: '#1a365d',
  labelColor: '#4a5568',
  cellLabelColor: '#fff',
  cellLabelShadow: '0 1px 3px rgba(0,0,0,0.5)',
  hoverOutlineColor: '#2b6cb0',
  tooltipBackground: '#ebf8ff',
  tooltipBorder: '#90cdf4',
  tooltipColor: '#2a4365',
  tooltipShadow: '0 4px 14px rgba(66,153,225,0.25)',
  legendBarBorder: '#bee3f8',
  legendLabelColor: '#4a5568',
  fontFamily: "'Inter', system-ui, sans-serif",
};

// ─── 2. Sunset Heat ─────────────────────────────────────────────
export const sunsetHeatTheme: HeatmapTheme = {
  name: 'Sunset Heat',
  colorRange: ['#fff7ec', '#fee8c8', '#fdd49e', '#fdbb84', '#fc8d59', '#ef6548', '#d7301f', '#990000'],
  backgroundColor: '#fffaf5',
  stroke: '#feebc8',
  strokeWidth: 1,
  cellBorderRadius: 0,
  titleColor: '#7b341e',
  labelColor: '#9c4221',
  cellLabelColor: '#7b341e',
  cellLabelShadow: '0 0 4px rgba(255,255,255,0.9)',
  hoverOutlineColor: '#c05621',
  tooltipBackground: '#fffaf0',
  tooltipBorder: '#fbd38d',
  tooltipColor: '#652B19',
  tooltipShadow: '0 4px 14px rgba(237,137,54,0.2)',
  legendBarBorder: '#fbd38d',
  legendLabelColor: '#9c4221',
  fontFamily: "'Georgia', serif",
};

// ─── 3. Neon Cyberpunk ──────────────────────────────────────────
export const neonCyberpunkTheme: HeatmapTheme = {
  name: 'Neon Cyberpunk',
  colorRange: ['#0d0221', '#190b3e', '#3b185f', '#6b2fa0', '#a855f7', '#d946ef', '#f472b6', '#fb923c'],
  backgroundColor: '#0a0a1a',
  stroke: '#1e1b4b',
  strokeWidth: 1,
  cellBorderRadius: 2,
  titleColor: '#c084fc',
  labelColor: '#a78bfa',
  cellLabelColor: '#e9d5ff',
  cellLabelShadow: '0 0 8px rgba(168,85,247,0.7)',
  hoverOutlineColor: '#d946ef',
  tooltipBackground: '#1e1044',
  tooltipBorder: '#7c3aed',
  tooltipColor: '#e9d5ff',
  tooltipShadow: '0 4px 20px rgba(168,85,247,0.4)',
  legendBarBorder: '#6d28d9',
  legendLabelColor: '#a78bfa',
  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
};

// ─── 4. Forest Canopy ───────────────────────────────────────────
export const forestCanopyTheme: HeatmapTheme = {
  name: 'Forest Canopy',
  colorRange: ['#f7fcf5', '#d5efcf', '#a1d99b', '#74c476', '#41ab5d', '#238b45', '#005a32', '#00340e'],
  backgroundColor: '#f7fdf5',
  stroke: '#c6f6d5',
  strokeWidth: 1,
  cellBorderRadius: 6,
  titleColor: '#22543d',
  labelColor: '#4a7c59',
  cellLabelColor: '#1a4731',
  cellLabelShadow: '0 0 3px rgba(255,255,255,0.7)',
  hoverOutlineColor: '#38a169',
  tooltipBackground: '#f0fff4',
  tooltipBorder: '#9ae6b4',
  tooltipColor: '#22543d',
  tooltipShadow: '0 4px 14px rgba(56,161,105,0.2)',
  legendBarBorder: '#9ae6b4',
  legendLabelColor: '#4a7c59',
  fontFamily: "'Merriweather', Georgia, serif",
};

// ─── 5. Monochrome Ink ──────────────────────────────────────────
export const monochromeInkTheme: HeatmapTheme = {
  name: 'Monochrome Ink',
  colorRange: ['#fafafa', '#e5e5e5', '#a3a3a3', '#737373', '#525252', '#262626', '#171717'],
  backgroundColor: '#ffffff',
  stroke: '#f5f5f5',
  strokeWidth: 1,
  cellBorderRadius: 0,
  titleColor: '#171717',
  labelColor: '#525252',
  cellLabelColor: '#fff',
  cellLabelShadow: '0 1px 2px rgba(0,0,0,0.6)',
  hoverOutlineColor: '#000',
  tooltipBackground: '#fafafa',
  tooltipBorder: '#d4d4d4',
  tooltipColor: '#171717',
  tooltipShadow: '0 2px 10px rgba(0,0,0,0.12)',
  legendBarBorder: '#d4d4d4',
  legendLabelColor: '#525252',
  fontFamily: "'SF Mono', 'Menlo', 'Consolas', monospace",
};

/** All built-in themes */
export const heatmapThemes = {
  oceanBreeze: oceanBreezeTheme,
  sunsetHeat: sunsetHeatTheme,
  neonCyberpunk: neonCyberpunkTheme,
  forestCanopy: forestCanopyTheme,
  monochromeInk: monochromeInkTheme,
} as const;

export type HeatmapThemeName = keyof typeof heatmapThemes;
