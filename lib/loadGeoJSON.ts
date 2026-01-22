import fs from 'fs';
import path from 'path';

export function loadGeoJSON(fileName: string): any {
	const filePath = path.join(process.cwd(), 'data', fileName);
	const raw = fs.readFileSync(filePath, 'utf-8');
	return JSON.parse(raw);
}
