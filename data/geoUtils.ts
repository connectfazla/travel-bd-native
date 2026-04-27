import { NAME_TO_ID } from './districts';

export interface LatLng { latitude: number; longitude: number }
export interface DistrictPolygon { districtId: string; rings: LatLng[][] }

function ringToLatLng(ring: number[][]): LatLng[] {
  return ring.map(([lng, lat]) => ({ latitude: lat, longitude: lng }));
}

function matchId(props: Record<string, unknown>): string | null {
  const candidates = [props.name, props.ADM2_EN, props.NAME_2, props.NAME, props.district]
    .filter(Boolean)
    .map((s) => String(s).toLowerCase().trim());
  for (const c of candidates) {
    if (NAME_TO_ID[c]) return NAME_TO_ID[c];
  }
  return null;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseGeoJSON(geo: any): DistrictPolygon[] {
  if (!geo?.features) return [];
  const result: DistrictPolygon[] = [];

  for (const feature of geo.features) {
    const dId = matchId(feature.properties || {});
    if (!dId) continue;
    const geom = feature.geometry;
    if (!geom) continue;

    if (geom.type === 'Polygon') {
      result.push({ districtId: dId, rings: geom.coordinates.map(ringToLatLng) });
    } else if (geom.type === 'MultiPolygon') {
      for (const poly of geom.coordinates) {
        result.push({ districtId: dId, rings: poly.map(ringToLatLng) });
      }
    }
  }
  return result;
}
