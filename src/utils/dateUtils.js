export function parseDate(value, XLSX) {
	if (value instanceof Date) return value;

	if (typeof value === 'number') {
		const parsed = XLSX.SSF.parse_date_code(value);

		if (parsed) {
			return new Date(
				parsed.y,
				parsed.m - 1,
				parsed.d,
				parsed.H,
				parsed.M,
				parsed.S
			);
		}
	}

	const result = new Date(value);

	return Number.isNaN(result.getTime()) ? null : result;
}

export function dateKey(date) {
	const y = date.getFullYear();
	const m = String(date.getMonth() + 1).padStart(2, 0);
	const d = String(date.getDate()).padStart(2, '0');
	return `${y}-${m}-${d}`;
}
