import { useMemo, useState } from 'react';
import { dateKey } from '../utils/dateUtils';

export function useTrafficFilters(data) {
	const [direction, setDirection] = useState('all');
	const [startDate, setStartDate] = useState('');
	const [endDate, setEndDate] = useState('');

	const filteredData = useMemo(() => {
		return data.filter((row) => {
			const day = dateKey(row.date);

			const matchesDirection =
				direction === 'all' || row.direction === direction;

			return (
				matchesDirection &&
				(!startDate || day >= startDate) &&
				(!endDate || day <= endDate)
			);
		});
	}, [data, direction, startDate, endDate]);

	return {
		direction,
		setDirection,
		startDate,
		setStartDate,
		endDate,
		setEndDate,
		filteredData,
	};
}
