import { useMemo } from 'react';

export function useTrafficStats(filteredData) {
	const stats = useMemo(() => {
		const vehicles = filteredData.reduce(
			(sum, row) => sum + row.vehicles,
			0
		);

		const weightedSpeed = vehicles
			? filteredData.reduce(
					(sum, row) => sum + row.averageSpeed * row.vehicles,
					0
				) / vehicles
			: 0;

		const maximumSpeed = filteredData.length
			? Math.max(...filteredData.map((row) => row.maxSpeed))
			: 0;

		const intervals = {};

		filteredData.forEach((row) => {
			const key = row.date.getTime();
			intervals[key] = (intervals[key] || 0) + row.vehicles;
		});

		const peakFlow = Math.max(0, ...Object.values(intervals));

		return {
			vehicles,
			weightedSpeed,
			maximumSpeed,
			peakFlow,
			observations: filteredData.length,
		};
	}, [filteredData]);

	return stats;
}
