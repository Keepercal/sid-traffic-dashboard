import { useMemo, useState } from 'react';
import { dateKey } from '../utils/dateUtils';

export function useTrafficFilters(data) {
	const [direction, setDirection] = useState('all');
	const [startDate, setStartDate] = useState('');
	const [endDate, setEndDate] = useState('');

	// Get the unique dates that exist in the dataset
	const availableDates = useMemo(() => {
		return [
			...new Set(
				data
					.filter(
						(row) =>
							row.date instanceof Date &&
							!Number.isNaN(row.date.getTime())
					)
					.map((row) => dateKey(row.date))
			),
		].sort();
	}, [data]);

	const filteredData = useMemo(() => {
		return data.filter((row) => {
			if (
				!(row.date instanceof Date) ||
				Number.isNaN(row.date.getTime())
			) {
				return false;
			}

			const day = dateKey(row.date);

			const matchesDirection =
				direction === 'all' || row.direction === direction;

			const matchesStartDate = !startDate || day >= startDate;
			const matchesEndDate = !endDate || day <= endDate;

			return matchesDirection && matchesStartDate && matchesEndDate;
		});
	}, [data, direction, startDate, endDate]);

	return {
		direction,
		setDirection,
		startDate,
		setStartDate,
		endDate,
		setEndDate,
		availableDates,
		filteredData,
	};
}
