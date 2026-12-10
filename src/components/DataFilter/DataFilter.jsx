export default function DataFilter({
	startDate,
	setStartDate,
	endDate,
	setEndDate,
	direction,
	setDirection,
}) {
	return (
		<section className="filters">
			<div>
				<label>Start date</label>
				<input
					type="date"
					value={startDate}
					max={endDate || undefined}
					onChange={(e) => setStartDate(e.target.value)}
				/>
			</div>

			<div>
				<label>End date</label>
				<input
					type="date"
					value={endDate}
					min={startDate || undefined}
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
		</section>
	);
}
