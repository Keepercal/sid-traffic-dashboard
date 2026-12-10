import {
	ResponsiveContainer,
	BarChart,
	Bar,
	XAxis,
	YAxis,
	Tooltip,
	CartesianGrid,
} from 'recharts';

export default function TrafficBarChart({
	title,
	description,
	data,
	xAxisKey,
	dataKey,
	barName,
	barColor = '#2563eb',
	height = 300,
}) {
	return (
		<div className="chart-panel">
			<h2>{title}</h2>
			<p>{description}</p>

			<ResponsiveContainer width="100%" height={height}>
				<BarChart data={data}>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis dataKey={xAxisKey} />
					<YAxis />
					<Tooltip />
					<Bar dataKey={dataKey} name={barName} fill={barColor} />
				</BarChart>
			</ResponsiveContainer>
		</div>
	);
}
