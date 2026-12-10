import { useMemo } from 'react';

export function useDirectionData(filteredData) {
	// Compare the two directions
	const directionData = useMemo(() => {
		const totals = {};

		filteredData.forEach((row) => {
			totals[row.direction] = (totals[row.direction] || 0) + row.vehicles;
		});

		return Object.entries(totals).map(([name, vehicles]) => ({
			name: `Direction ${name}`,
			vehicles,
		}));
	}, [filteredData]);

	return directionData;
}
