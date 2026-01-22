import fs from 'fs';
import path from 'path';
import { Coordinates } from './types';

const CACHE_PATH = path.join(process.cwd(), 'data', 'cache.json');

export async function geocode(address: string): Promise<Coordinates> {
	const cacheRaw = fs.readFileSync(CACHE_PATH, 'utf-8');
	const cache = cacheRaw
		? (JSON.parse(cacheRaw) as Record<string, Coordinates>)
		: {};

	if (cache[address]) {
		return cache[address];
	}

	const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;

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
	fs.writeFileSync(CACHE_PATH, JSON.stringify(cache, null, 2));

	return coords;
}
