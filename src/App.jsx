import './App.css';

/* Components */
import StatCard from './components/StatCard/StatCard';
import UploadFileButton from './components/UploadFileButton/UploadFileButton';
import DataFilter from './components/DataFilter/DataFilter';
import Map from './components/Map/Map';

/* Hooks */
import { useTrafficData } from './hooks/useTrafficData';
import { useTrafficAnalysis } from './hooks/useTrafficAnalysis';
import { useTrafficFilters } from './hooks/useTrafficFilters';
import { useTrafficStats } from './hooks/useTrafficStats';
import { useDailyTraffic } from './hooks/useDailyTraffic';
import { useDirectionData } from './hooks/useDirectionData';

/* Charts */
import TrafficBarChart from './charts/TrafficBarChart';
import TrafficLineChart from './charts/TrafficLineChart';

const numberFormat = new Intl.NumberFormat('en-GB');

function App() {
	const { data, fileName, error, handleFileUpload } = useTrafficData();

	const {
		direction,
		setDirection,

		startDate,
		setStartDate,

		endDate,
		setEndDate,

		filteredData,
	} = useTrafficFilters(data);

	const { hourlyData } = useTrafficAnalysis(filteredData);
	const stats = useTrafficStats(filteredData);
	const dailyData = useDailyTraffic(filteredData);
	const directionData = useDirectionData(filteredData);

	return (
		<div className="app">
			<header className="header">
				<div>
					<h1>Curry Rivel Parish Council SID Traffic Dashboard</h1>
				</div>

				<UploadFileButton onChange={handleFileUpload} />
			</header>

			{error && <div className="error">{error}</div>}

			{!data.length ? (
				<section className="upload-panel">
					<h2>Welcome to your traffic dashboard</h2>
					<p>
						Upload an Excel or CSV traffic survey file to begin
						analysing your data.
					</p>
					<p>Supported formats: XLSX, XLS and CSV.</p>
				</section>
			) : (
				<>
					<div className="file-info">
						<span>
							Loaded file: <strong>{fileName}</strong>
						</span>
						<span>{numberFormat.format(data.length)} records</span>
					</div>

					<DataFilter
						startDate={startDate}
						setStartDate={setStartDate}
						endDate={endDate}
						setEndDate={setEndDate}
						direction={direction}
						setDirection={setDirection}
					/>

					<section className="stats-grid">
						<StatCard
							title="Total vehicles"
							value={numberFormat.format(stats.vehicles)}
						/>

						<StatCard
							title="Weighted average speed"
							value={`${stats.weightedSpeed.toFixed(1)} mph`}
						/>

						<StatCard
							title="Maximum recorded speed"
							value={`${stats.maximumSpeed} mph`}
						/>

						<StatCard
							title="Peak hourly flow"
							value={numberFormat.format(stats.peakFlow)}
						/>
					</section>

					<p className="record-count">
						Showing {numberFormat.format(stats.observations)}{' '}
						observations
					</p>

					<section className="charts-grid">
						{/* Daily Traffic Trend */}
						<div className="wide-chart">
							<TrafficLineChart
								title="Daily traffic trend"
								description="Total vehicles recorded each day"
								data={dailyData}
								xAxisKey="date"
								dataKey="vehicles"
								lineName="Vehicles"
								lineColor="#2563eb"
								lineType="monotone"
								showDots={false}
								xAxisFontSize={10}
								minTickGap={30}
							/>
						</div>

						<Map />

						{/* Traffic Volume by Hour */}
						<TrafficBarChart
							title="Traffic volume by hour"
							description="Total vehicles grouped by hour of day"
							data={hourlyData}
							xAxisKey="hour"
							dataKey="vehicles"
							barName="Vehicles"
							barColor="#2563eb"
						/>

						{/* Average Speed by Hour */}
						<TrafficLineChart
							title="Average speed by hour"
							description="Vehicle-weighted average speed"
							data={hourlyData}
							xAxisKey="hour"
							dataKey="averageSpeed"
							lineName="Average speed"
							lineColor="#059669"
							lineWidth={3}
							lineType="monotone"
							yAxisUnit=" mph"
						/>

						{/* Traffic by Direction */}
						<TrafficBarChart
							title="Traffic by direction"
							description="Vehicle totals for each direction"
							data={directionData}
							xAxisKey="name"
							dataKey="vehicles"
							barName="Vehicles"
							barColor="#7c3aed"
						/>
					</section>
				</>
			)}
		</div>
	);
}

export default App;
