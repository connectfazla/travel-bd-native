import { useState, useEffect } from 'react';
import { parseGeoJSON, type DistrictPolygon } from '../data/geoUtils';

// Expo requires static require for local assets
const GEO_DATA = require('../assets/bd-districts.geojson');

export function useDistrictPolygons() {
  const [polygons, setPolygons] = useState<DistrictPolygon[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // parseGeoJSON is synchronous — run off the initial render to avoid jank
    const timer = setTimeout(() => {
      const parsed = parseGeoJSON(GEO_DATA);
      setPolygons(parsed);
      setReady(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return { polygons, ready };
}
