import { useMemo } from 'react';

/**
 * Interpolates between colors based on a normalized value (0–1).
 * Accepts hex colors in the colorRange array.
 */
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [
    parseInt(h.substring(0, 2), 16),
    parseInt(h.substring(2, 4), 16),
    parseInt(h.substring(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    '#' +
    [r, g, b]
      .map((v) => Math.round(v).toString(16).padStart(2, '0'))
      .join('')
  );
}

function interpolateColor(colorRange: string[], t: number): string {
  const clamped = Math.max(0, Math.min(1, t));
  const segments = colorRange.length - 1;
  const segIndex = Math.min(Math.floor(clamped * segments), segments - 1);
  const segT = clamped * segments - segIndex;

  const [r1, g1, b1] = hexToRgb(colorRange[segIndex]);
  const [r2, g2, b2] = hexToRgb(colorRange[segIndex + 1]);

  return rgbToHex(
    r1 + (r2 - r1) * segT,
    g1 + (g2 - g1) * segT,
    b1 + (b2 - b1) * segT,
  );
}

export interface HeatmapConfig<T> {
  /** Data records */
  data: T[];
  /** Key for x-axis categories */
  xKey: keyof T & string;
  /** Key for y-axis categories */
  yKey: keyof T & string;
  /** Key for the numeric value driving the color */
  colorKey: keyof T & string;
  /** Array of 2+ hex colors for the gradient */
  colorRange?: string[];
  /** Display name for x-axis */
  xName?: string;
  /** Display name for y-axis */
  yName?: string;
  /** Display name for color values */
  colorName?: string;
  /** Whether to show labels inside cells */
  labelEnabled?: boolean;
  /** Format function for cell labels */
  labelFormatter?: (params: { datum: T; colorKey: string }) => string;
  /** Cell stroke color */
  stroke?: string;
  /** Cell stroke width */
  strokeWidth?: number;
}

export interface ComputedCell<T> {
  datum: T;
  xIndex: number;
  yIndex: number;
  color: string;
  value: number;
  label: string;
}

export interface HeatmapComputed<T> {
  cells: ComputedCell<T>[];
  xCategories: string[];
  yCategories: string[];
  minValue: number;
  maxValue: number;
  colorRange: string[];
}

const DEFAULT_COLOR_RANGE = ['#43a2ca', '#a8ddb5', '#f0f9e8'];

export function useHeatmapData<T extends Record<string, unknown>>(
  config: HeatmapConfig<T>,
): HeatmapComputed<T> {
  const {
    data,
    xKey,
    yKey,
    colorKey,
    colorRange = DEFAULT_COLOR_RANGE,
    labelEnabled = false,
    labelFormatter,
  } = config;

  return useMemo(() => {
    // Extract unique ordered categories
    const xCategories = [...new Set(data.map((d) => String(d[xKey])))];
    const yCategories = [...new Set(data.map((d) => String(d[yKey])))];

    // Compute min/max
    const values = data.map((d) => Number(d[colorKey]));
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const range = maxValue - minValue || 1;

    const cells: ComputedCell<T>[] = data.map((datum) => {
      const xIndex = xCategories.indexOf(String(datum[xKey]));
      const yIndex = yCategories.indexOf(String(datum[yKey]));
      const value = Number(datum[colorKey]);
      const t = (value - minValue) / range;
      const color = interpolateColor(colorRange, t);

      let label = '';
      if (labelEnabled) {
        label = labelFormatter
          ? labelFormatter({ datum, colorKey })
          : String(value);
      }

      return { datum, xIndex, yIndex, color, value, label };
    });

    return { cells, xCategories, yCategories, minValue, maxValue, colorRange };
  }, [data, xKey, yKey, colorKey, colorRange, labelEnabled, labelFormatter]);
}
