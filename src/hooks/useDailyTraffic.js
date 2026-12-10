import { dateKey } from '../utils/dateUtils';
import { useMemo } from 'react';

export function useDailyTraffic(filteredData) {
	const dailyData = useMemo(() => {
		const days = {};

		filteredData.forEach((row) => {
			const day = dateKey(row.date);
			days[day] = (days[day] || 0) + row.vehicles;
		});

		return Object.entries(days)
			.sort(([a], [b]) => a.localeCompare(b))
			.map(([date, vehicles]) => ({
				date,
				vehicles,
			}));
	}, [filteredData]);

	return dailyData;
}
