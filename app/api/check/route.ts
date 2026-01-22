import { NextRequest, NextResponse } from 'next/server';
import { geocode } from '@/lib/geocode';
import { loadGeoJSON } from '@/lib/loadGeoJSON';
import { findZone } from '@/lib/findZone';
import { ZoneFeatureCollection } from '@/lib/types';

export async function POST(req: NextRequest) {
	const { address } = await req.json();

	if (!address || typeof address !== 'string') {
		return NextResponse.json({ error: 'Brak adresu' }, { status: 400 });
	}

	try {
		const coords = await geocode(address);

		const snowGeoJSON = loadGeoJSON(
			'snow_zones.geojson',
		) as ZoneFeatureCollection;
		const windGeoJSON = loadGeoJSON(
			'wind_zones.geojson',
		) as ZoneFeatureCollection;

		const snowZone = findZone(coords, snowGeoJSON);
		const windZone = findZone(coords, windGeoJSON);

		return NextResponse.json({
			address,
			lat: coords.lat,
			lon: coords.lon,
			snow_zone: snowZone ?? 'Poza zakresem danych',
			wind_zone: windZone ?? 'Poza zakresem danych',
		});
	} catch (e: any) {
		return NextResponse.json(
			{ error: e.message ?? 'Błąd przetwarzania żądania' },
			{ status: 500 },
		);
	}
}
