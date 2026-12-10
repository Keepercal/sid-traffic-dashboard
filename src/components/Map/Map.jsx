import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

import L from 'leaflet';

import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

// Configure Leaflet marker images for Vite
const sidIcon = L.icon({
	iconRetinaUrl: markerIcon2x,
	iconUrl: markerIcon,
	shadowUrl: markerShadow,
	iconSize: [25, 41],
	iconAnchor: [12, 41],
	popupAnchor: [1, -34],
	shadowSize: [41, 41],
});

export default function Map() {
	return (
		<div className="chart-panel">
			<h2>SID Locations</h2>
			<p>
				Locations of the East and West Speed Indication Devices (SIDs)
			</p>

			<MapContainer
				center={[51.02201849, -2.87147679]}
				zoom={15}
				scrollWheelZoom={false}
				style={{ height: '400px', width: '100%' }}
			>
				<TileLayer
					attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
					url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				/>

				<Marker
					position={[51.0198324075838, -2.8791219527726155]}
					icon={sidIcon}
				>
					<Popup>
						<strong>West SID</strong>
						<br />
						Traffic monitoring location
					</Popup>
				</Marker>

				<Marker
					position={[51.02420457707505, -2.8638316270620625]}
					icon={sidIcon}
				>
					<Popup>
						<strong>East SID</strong>
						<br />
						Traffic monitoring location
					</Popup>
				</Marker>
			</MapContainer>
		</div>
	);
}
