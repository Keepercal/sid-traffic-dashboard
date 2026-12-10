import './DataFilter.css';

export default function DataFilter({
	startDate,
	setStartDate,
	endDate,
	setEndDate,
	direction,
	setDirection,
	availableDates = [],
}) {
	const minDate = availableDates[0] || '';
	const maxDate = availableDates[availableDates.length - 1] || '';

	function resetFilters() {
		setStartDate('');
		setEndDate('');
		setDirection('all');
	}

	return (
		<section className="filters">
			<div>
				<label>Start date</label>
				<input
					type="date"
					value={startDate}
					min={minDate}
					max={endDate || maxDate}
					onChange={(e) => setStartDate(e.target.value)}
				/>
			</div>

			<div>
				<label>End date</label>
				<input
					type="date"
					value={endDate}
					min={startDate || minDate}
					max={maxDate}
					onChange={(e) => setEndDate(e.target.value)}
				/>
			</div>

			<div>
				<label>Direction</label>
				<select
					value={direction}
					onChange={(e) => setDirection(e.target.value)}
				>
					<option value="all">All directions</option>
					<option value="0">Direction 0</option>
					<option value="1">Direction 1</option>
				</select>
			</div>

			<button type="button" onClick={resetFilters}>
				Reset filters
			</button>
		</section>
	);
}
