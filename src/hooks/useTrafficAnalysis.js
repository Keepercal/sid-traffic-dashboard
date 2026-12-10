import { useMemo } from 'react';
import { calculateHourlyData } from '../utils/calculateHourlyData';

export function useTrafficAnalysis(filteredData) {
	const hourlyData = useMemo(
		() => calculateHourlyData(filteredData),
		[filteredData]
	);

	return {
		hourlyData,
	};
}
