import { useState, useCallback, type CSSProperties } from 'react';
import { useHeatmapData, type HeatmapConfig, type ComputedCell } from '../../hooks/useHeatmapData';
import type { HeatmapTheme, HeatmapThemeName } from './themes';
import { heatmapThemes } from './themes';
import './Heatmap.css';

export interface GradientLegendConfig {
  /** Show the gradient legend */
  enabled?: boolean;
  /** Position of the legend */
  position?: 'top' | 'right' | 'bottom' | 'left';
  /** Thickness of the gradient bar (px) */
  thickness?: number;
  /** Preferred length of the gradient bar (px) */
  preferredLength?: number;
}

export interface HeatmapProps<T extends Record<string, unknown>> extends HeatmapConfig<T> {
  /** Width of each cell in pixels */
  cellWidth?: number;
  /** Height of each cell in pixels */
  cellHeight?: number;
  /** Chart title */
  title?: string;
  /** Width of the y-axis label column */
  yLabelWidth?: number;
  /** Gradient legend options */
  gradientLegend?: GradientLegendConfig;
  /** Apply a built-in theme by name, or pass a full theme object */
  theme?: HeatmapThemeName | HeatmapTheme;
}

export function Heatmap<T extends Record<string, unknown>>(props: HeatmapProps<T>) {
  // Resolve theme
  const resolvedTheme: HeatmapTheme | undefined =
    typeof props.theme === 'string'
      ? heatmapThemes[props.theme]
      : props.theme;

  const {
    cellWidth = 52,
    cellHeight = 36,
    title,
    yLabelWidth = 48,
    stroke = resolvedTheme?.stroke ?? '#fff',
    strokeWidth = resolvedTheme?.strokeWidth ?? 1,
    colorRange: colorRangeProp,
    gradientLegend: legend = {},
    theme: _theme,
    ...configProps
  } = props;

  // Theme-aware color range: explicit prop > theme > default
  const effectiveColorRange = colorRangeProp ?? resolvedTheme?.colorRange;

  const {
    enabled: legendEnabled = true,
    position: legendPosition = 'bottom',
    thickness: legendThickness = 16,
    preferredLength: legendLength = 260,
  } = legend;

  const computed = useHeatmapData({
    ...configProps,
    stroke,
    strokeWidth,
    ...(effectiveColorRange ? { colorRange: effectiveColorRange } : {}),
  });
  const { cells, xCategories, yCategories, minValue, maxValue, colorRange } = computed;

  // Tooltip state
  const [tooltip, setTooltip] = useState<{
    cell: ComputedCell<T>;
    x: number;
    y: number;
  } | null>(null);

  const handleMouseEnter = useCallback(
    (cell: ComputedCell<T>, e: React.MouseEvent) => {
      setTooltip({ cell, x: e.clientX, y: e.clientY });
    },
    [],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      setTooltip((prev) => (prev ? { ...prev, x: e.clientX, y: e.clientY } : null));
    },
    [],
  );

  const handleMouseLeave = useCallback(() => {
    setTooltip(null);
  }, []);

  // Build gradient CSS
  const gradientCss =
    legendPosition === 'left' || legendPosition === 'right'
      ? `linear-gradient(to top, ${colorRange.join(', ')})`
      : `linear-gradient(to right, ${colorRange.join(', ')})`;

  const isVerticalLegend = legendPosition === 'left' || legendPosition === 'right';

  const legendBar: CSSProperties = isVerticalLegend
    ? { width: legendThickness, height: legendLength, background: gradientCss }
    : { height: legendThickness, width: legendLength, background: gradientCss };

  // Render gradient legend
  const renderLegend = () => {
    if (!legendEnabled) return null;
    const labelsClass = isVerticalLegend
      ? 'heatmap-gradient-labels heatmap-gradient-labels-vertical'
      : 'heatmap-gradient-labels heatmap-gradient-labels-horizontal';

    return (
      <div
        className={`heatmap-gradient-legend ${isVerticalLegend ? '' : 'heatmap-gradient-legend-horizontal'}`}
      >
        <div
          className="heatmap-gradient-bar"
          style={{
            ...legendBar,
            borderColor: resolvedTheme?.legendBarBorder,
          }}
        />
        <div
          className={labelsClass}
          style={{ color: resolvedTheme?.legendLabelColor }}
        >
          <span>{minValue.toFixed(1)}</span>
          <span>{maxValue.toFixed(1)}</span>
        </div>
      </div>
    );
  };

  const xName = props.xName ?? props.xKey;
  const yName = props.yName ?? props.yKey;
  const colorName = props.colorName ?? props.colorKey;

  // CSS custom properties for theme
  const themeVars: CSSProperties & Record<string, string | undefined> = {
    '--hm-bg': resolvedTheme?.backgroundColor,
    '--hm-title-color': resolvedTheme?.titleColor,
    '--hm-label-color': resolvedTheme?.labelColor,
    '--hm-hover-outline': resolvedTheme?.hoverOutlineColor,
    '--hm-font': resolvedTheme?.fontFamily,
    '--hm-tooltip-bg': resolvedTheme?.tooltipBackground,
    '--hm-tooltip-border': resolvedTheme?.tooltipBorder,
    '--hm-tooltip-color': resolvedTheme?.tooltipColor,
    '--hm-tooltip-shadow': resolvedTheme?.tooltipShadow,
    '--hm-cell-label-color': resolvedTheme?.cellLabelColor,
    '--hm-cell-label-shadow': resolvedTheme?.cellLabelShadow,
    '--hm-cell-radius': resolvedTheme ? `${resolvedTheme.cellBorderRadius}px` : undefined,
  };

  return (
    <div
      className="heatmap-container"
      style={{
        ...themeVars,
        ...(resolvedTheme?.containerStyle),
      } as CSSProperties}
    >
      {title && <h3 className="heatmap-title">{title}</h3>}

      <div
        className="heatmap-wrapper"
        style={{
          flexDirection:
            legendPosition === 'left'
              ? 'row-reverse'
              : legendPosition === 'right'
                ? 'row'
                : legendPosition === 'top'
                  ? 'column-reverse'
                  : 'column',
        }}
      >
        <div
          className="heatmap-grid-area"
          style={{ '--y-label-width': `${yLabelWidth}px` } as CSSProperties}
        >
          {/* X-axis labels */}
          <div className="heatmap-x-labels">
            {xCategories.map((label) => (
              <div
                key={label}
                className="heatmap-x-label"
                style={{ width: cellWidth }}
              >
                {label}
              </div>
            ))}
          </div>

          {/* Grid rows */}
          {yCategories.map((yLabel, yIdx) => (
            <div key={yLabel} className="heatmap-row">
              <div
                className="heatmap-y-label"
                style={{ width: yLabelWidth }}
              >
                {yLabel}
              </div>
              {xCategories.map((_xLabel, xIdx) => {
                const cell = cells.find(
                  (c) => c.xIndex === xIdx && c.yIndex === yIdx,
                );
                if (!cell) return <div key={xIdx} style={{ width: cellWidth, height: cellHeight }} />;

                return (
                  <div
                    key={xIdx}
                    className="heatmap-cell"
                    style={{
                      width: cellWidth,
                      height: cellHeight,
                      backgroundColor: cell.color,
                      border: `${strokeWidth}px solid ${stroke}`,
                      borderRadius: resolvedTheme ? resolvedTheme.cellBorderRadius : undefined,
                    }}
                    onMouseEnter={(e) => handleMouseEnter(cell, e)}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                  >
                    {props.labelEnabled && cell.label && (
                      <span className="heatmap-cell-label">{cell.label}</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {renderLegend()}
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="heatmap-tooltip"
          style={{
            left: tooltip.x + 14,
            top: tooltip.y + 14,
          }}
        >
          <div className="heatmap-tooltip-title">
            {String(tooltip.cell.datum[props.xKey])} – {String(tooltip.cell.datum[props.yKey])}
          </div>
          <div className="heatmap-tooltip-row">
            <span
              className="heatmap-tooltip-swatch"
              style={{ backgroundColor: tooltip.cell.color }}
            />
            <span>
              {colorName}: {tooltip.cell.value.toFixed(1)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
