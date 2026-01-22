import { FeatureCollection, Polygon } from 'geojson';

export type Coordinates = {
	lat: number;
	lon: number;
};

export type ZoneProperties = {
	[key: string]: any;
	strefa: string;
};

export type ZoneFeatureCollection = FeatureCollection<Polygon, ZoneProperties>;

export type CheckResult = {
	snow_zone: string | null;
	wind_zone: string | null;
	lat: number;
	lon: number;
	error?: string;
};
