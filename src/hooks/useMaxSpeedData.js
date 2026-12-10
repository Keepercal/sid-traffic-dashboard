import { useMemo } from 'react';

export function useMaxSpeedData(filteredData) {
	const maxSpeedData = useMemo(() => {
		const hours = {};

		filteredData.forEach((row) => {
			const hour = row.date.getHours();

			if (hours[hour] === undefined || row.maxSpeed > hours[hour]) {
				hours[hour] = row.maxSpeed;
			}
		});

		return Object.entries(hours)
			.sort(([a], [b]) => Number(a) - Number(b))
			.map(([hour, maxSpeed]) => ({
				hour: `${String(hour).padStart(2, '0')}:00`,
				maxSpeed,
			}));
	}, [filteredData]);

	return maxSpeedData;
}
