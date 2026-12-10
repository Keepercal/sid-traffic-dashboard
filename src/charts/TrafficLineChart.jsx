import {
	ResponsiveContainer,
	LineChart,
	Line,
	XAxis,
	YAxis,
	Tooltip,
	CartesianGrid,
} from 'recharts';

export default function TrafficLineChart({
	title,
	description,
	data,
	xAxisKey,
	dataKey,
	lineName,
	lineColor = '#059669',
	lineWidth = 3,
	lineType = 'monotone',
	yAxisUnit = '',
	height = 300,
	showDots = true,
	xAxisFontSize,
	minTickGap,
}) {
	return (
		<div className="chart-panel">
			<h2>{title}</h2>
			<p>{description}</p>

			<ResponsiveContainer width="100%" height={height}>
				<LineChart data={data}>
					<CartesianGrid strokeDasharray="3 3" />
					<XAxis
						dataKey={xAxisKey}
						tick={
							xAxisFontSize
								? { fontSize: xAxisFontSize }
								: undefined
						}
						minTickGap={minTickGap}
					/>
					<YAxis unit={yAxisUnit} />
					<Tooltip />
					<Line
						type={lineType}
						dataKey={dataKey}
						name={lineName}
						stroke={lineColor}
						strokeWidth={lineWidth}
						dot={showDots}
					/>
				</LineChart>
			</ResponsiveContainer>
		</div>
	);
}
