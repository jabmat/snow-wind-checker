import { point as turfPoint, booleanPointInPolygon } from '@turf/turf';
import { Coordinates, ZoneFeatureCollection } from './types';

export function findZone(
	coords: Coordinates,
	geojson: ZoneFeatureCollection,
): string | null {
	const point = turfPoint([coords.lon, coords.lat]);

	for (const feature of geojson.features) {
		if (booleanPointInPolygon(point, feature)) {
			return feature.properties.strefa;
		}
	}

	return null;
}
