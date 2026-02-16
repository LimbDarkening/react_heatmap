import { useQuery } from '@tanstack/react-query';
import { Heatmap, heatmapThemes, type HeatmapThemeName } from './components/Heatmap';
import { temperatureData, type TemperatureRecord } from './data/sampleData';
import './App.css';

// Simulate fetching data (swap this with a real API later)
async function fetchTemperatureData(): Promise<TemperatureRecord[]> {
  await new Promise((r) => setTimeout(r, 300));
  return temperatureData;
}

const themeNames = Object.keys(heatmapThemes) as HeatmapThemeName[];

const themeDescriptions: Record<HeatmapThemeName, string> = {
  oceanBreeze: 'Cool blues with soft rounded cells — ideal for scientific data',
  sunsetHeat: 'Warm orange-red tones with serif labels — classical heat palette',
  neonCyberpunk: 'Dark background with vibrant purples and pinks — bold and futuristic',
  forestCanopy: 'Fresh greens with rounded cells — natural and organic feel',
  monochromeInk: 'Pure grayscale with mono font — minimal, print-ready aesthetic',
};

function App() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['temperature-data'],
    queryFn: fetchTemperatureData,
  });

  if (isLoading) return <p>Loading heatmap data…</p>;
  if (error) return <p>Error loading data: {String(error)}</p>;
  if (!data) return null;

  return (
    <div style={{ padding: 32, maxWidth: 1000, margin: '0 auto' }}>
      <h1>React Heatmap — Theme Gallery</h1>
      <p style={{ color: '#888', marginBottom: 32 }}>
        5 themed variants reproducing the{' '}
        <a
          href="https://www.ag-grid.com/charts/angular/heatmap-series/"
          target="_blank"
          rel="noreferrer"
        >
          AG Charts Heatmap
        </a>{' '}
        component
      </p>

      {themeNames.map((themeName) => (
        <section key={themeName} style={{ marginBottom: 56 }}>
          <h2 style={{ fontSize: '1.2rem', marginBottom: 4, textTransform: 'capitalize' }}>
            {heatmapThemes[themeName].name}
          </h2>
          <p style={{ color: '#777', fontSize: '0.85rem', marginTop: 0, marginBottom: 16 }}>
            {themeDescriptions[themeName]}
          </p>
          <Heatmap
            data={data}
            xKey="month"
            yKey="year"
            colorKey="temperature"
            xName="Month"
            yName="Year"
            colorName="Temperature (°C)"
            title="UK Monthly Mean Temperature °C"
            theme={themeName}
            labelEnabled
            labelFormatter={({ datum, colorKey }) => {
              const val = datum[colorKey as keyof typeof datum] as number;
              return `${val.toFixed(0)}°`;
            }}
            gradientLegend={{ enabled: true, position: 'right', preferredLength: 180 }}
          />
        </section>
      ))}
    </div>
  );
}

export default App;
