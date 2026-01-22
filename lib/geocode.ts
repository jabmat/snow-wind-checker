import { Coordinates } from './types';

const cache: Record<string, Coordinates> = {};

export async function geocode(address: string): Promise<Coordinates> {
	if (cache[address]) {
		return cache[address];
	}

	const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
		address,
	)}`;

	const res = await fetch(url, {
		headers: {
			'User-Agent': 'snow-wind-checker/1.0 (dsev1056@outlook.com)',
		},
	});
	const data = await res.json();
	if (!Array.isArray(data) || data.length === 0) {
		throw new Error('No results found for address');
	}

	const coords: Coordinates = {
		lat: parseFloat(data[0].lat),
		lon: parseFloat(data[0].lon),
	};

	cache[address] = coords;

	return coords;
}
