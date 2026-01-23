'use client';

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix for default icon issue with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
	iconRetinaUrl:
		'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
	iconUrl:
		'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
	shadowUrl:
		'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapProps {
	lat: number;
	lon: number;
	address: string;
}

const MapUpdater: React.FC<{ lat: number; lon: number }> = ({ lat, lon }) => {
	const map = useMap();
	useEffect(() => {
		map.setView([lat, lon], map.getZoom());
	}, [lat, lon, map]);
	return null;
};

const Map: React.FC<MapProps> = ({ lat, lon, address }) => {
	return (
		<MapContainer
			center={[lat, lon]}
			zoom={13}
			style={{ height: '400px', width: '100%' }}>
			<TileLayer
				url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
				attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
			/>
			<Marker position={[lat, lon]}>
				<Popup>{address}</Popup>
			</Marker>
			<MapUpdater lat={lat} lon={lon} />
		</MapContainer>
	);
};

export default Map;
