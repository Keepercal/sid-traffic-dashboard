export function calculateHourlyData(filteredData) {
	const hours = {};

	filteredData.forEach((row) => {
		const hour = row.date.getHours();

		if (!hours[hour]) {
			hours[hour] = {
				hour: `${String(hour).padStart(2, '0')}:00`,
				vehicles: 0,
				speedTotal: 0,
				speedVehicles: 0,
			};
		}

		hours[hour].vehicles += row.vehicles;
		hours[hour].speedTotal += row.averageSpeed * row.vehicles;
		hours[hour].speedVehicles += row.vehicles;
	});

	return Object.values(hours)
		.sort((a, b) => a.hour.localeCompare(b.hour))
		.map((row) => ({
			...row,
			averageSpeed: row.speedVehicles
				? Number((row.speedTotal / row.speedVehicles).toFixed(1))
				: 0,
		}));
}
