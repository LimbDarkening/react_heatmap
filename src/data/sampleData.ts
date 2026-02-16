// UK monthly mean temperature data (°C) — similar to the AG Charts heatmap example
export interface TemperatureRecord {
  month: string;
  year: string;
  temperature: number;
}

const months = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

const years = ['2018', '2019', '2020', '2021', '2022', '2023'];

// Approximate UK monthly mean temperatures (°C)
const temperaturesByYear: Record<string, number[]> = {
  '2018': [3.4, 2.4, 3.8, 9.1, 12.7, 15.8, 18.5, 16.2, 13.5, 10.0, 7.1, 5.3],
  '2019': [3.8, 6.0, 7.2, 8.8, 11.0, 14.2, 17.6, 17.0, 14.1, 9.5, 5.5, 5.0],
  '2020': [5.2, 5.3, 5.9, 10.0, 12.0, 14.6, 16.1, 17.5, 13.8, 9.7, 7.4, 4.1],
  '2021': [2.9, 4.4, 6.7, 6.4, 10.0, 15.0, 18.2, 16.0, 15.6, 11.1, 6.9, 5.2],
  '2022': [4.5, 5.8, 7.1, 8.8, 12.5, 14.9, 18.1, 18.3, 13.9, 11.7, 7.8, 3.1],
  '2023': [5.1, 5.0, 6.3, 8.2, 11.8, 16.0, 17.2, 16.8, 15.2, 11.5, 7.0, 5.8],
};

export function generateTemperatureData(): TemperatureRecord[] {
  const data: TemperatureRecord[] = [];
  for (const year of years) {
    for (let i = 0; i < months.length; i++) {
      data.push({
        month: months[i],
        year,
        temperature: temperaturesByYear[year][i],
      });
    }
  }
  return data;
}

export const temperatureData = generateTemperatureData();
