import { useMemo } from 'react';

export function useAverageHourlyVolume(filteredData) {
	const averageHourlyVolume = useMemo(() => {
		// First, combine both directions at each timestamp
		const intervals = {};

		filteredData.forEach((row) => {
			const timestamp = row.date.getTime();

			if (!intervals[timestamp]) {
				intervals[timestamp] = {
					hour: row.date.getHours(),
					vehicles: 0,
				};
			}

			intervals[timestamp].vehicles += row.vehicles;
		});

		// Then group the combined intervals by hour of day
		const hours = {};

		Object.values(intervals).forEach((interval) => {
			const hour = interval.hour;

			if (!hours[hour]) {
				hours[hour] = {
					totalVehicles: 0,
					observations: 0,
				};
			}

			hours[hour].totalVehicles += interval.vehicles;
			hours[hour].observations += 1;
		});

		// Calculate the average combined traffic volume per interval
		return Object.entries(hours)
			.sort(([a], [b]) => Number(a) - Number(b))
			.map(([hour, values]) => ({
				hour: `${String(hour).padStart(2, '0')}:00`,
				averageVehicles: Math.round(
					values.totalVehicles / values.observations
				),
			}));
	}, [filteredData]);

	return averageHourlyVolume;
}
