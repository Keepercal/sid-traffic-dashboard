import * as XLSX from 'xlsx';
import { parseDate, dateKey } from './dateUtils';

export async function parseFile(file) {
	const buffer = await file.arrayBuffer();

	const workbook = XLSX.read(buffer, {
		type: 'array',
		cellDates: true,
	});

	// Find the first non-empty worksheet
	const sheetName = workbook.SheetNames.find(
		(name) => workbook.Sheets[name]['!ref']
	);

	if (!sheetName) {
		throw new Error('No data found in workbook');
	}

	const worksheet = workbook.Sheets[sheetName];

	const rows = XLSX.utils.sheet_to_json(worksheet, { defval: null });

	const required = [
		'Created date',
		'Direction',
		'Number of vehicles',
		'Average speed',
		'Max speed',
	];

	if (!rows.length) {
		throw new Error('The worksheet contains no records');
	}

	const missing = required.filter(
		(column) => !Object.keys(rows[0]).includes(column)
	);

	if (missing.length) {
		throw new Error('Missing required columns: ' + missing.join(', '));
	}

	const cleaned = rows
		.map((row) => ({
			date: parseDate(row['Created date']),
			direction: String(row.Direction),
			vehicles: Number(row['Number of vehicles']),
			averageSpeed: Number(row['Average speed']),
			maxSpeed: Number(row['Max speed']),
		}))
		.filter(
			(row) =>
				row.date &&
				Number.isFinite(row.vehicles) &&
				row.vehicles >= 0 &&
				Number.isFinite(row.averageSpeed) &&
				Number.isFinite(row.maxSpeed)
		);

	if (!cleaned.length) {
		throw new Error('No valid traffic records were found.');
	}

	const dates = cleaned.map((row) => dateKey(row.date)).sort();

	return {
		data: cleaned,
		startDate: dates[0],
		endDate: dates[dates.length - 1],
	};
}
