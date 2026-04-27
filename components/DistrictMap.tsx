import React, { useRef, useCallback } from 'react';
import { StyleSheet } from 'react-native';
import MapView, { Polygon, PROVIDER_DEFAULT } from 'react-native-maps';
import type { DistrictPolygon } from '../data/geoUtils';
import { Colors } from '../constants/theme';

const BD_REGION = {
  latitude: 23.685,
  longitude: 90.356,
  latitudeDelta: 6.5,
  longitudeDelta: 5.0,
};

interface Props {
  polygons: DistrictPolygon[];
  visited: string[];
  wishlist: string[];
  selectedId: string | null;
  onDistrictPress: (districtId: string) => void;
}

function getFillColor(id: string, visited: string[], wishlist: string[], selected: string | null) {
  if (visited.includes(id)) return selected === id ? '#1E4A2D' : Colors.districtVisited;
  if (wishlist.includes(id)) return selected === id ? '#A55E38' : Colors.districtWishlist;
  return selected === id ? '#C8C0A8' : Colors.districtDefault;
}

function getStrokeColor(id: string, visited: string[], wishlist: string[], selected: string | null) {
  if (selected === id) return Colors.ink;
  if (visited.includes(id)) return '#1A3D28';
  if (wishlist.includes(id)) return '#A85A3C';
  return 'rgba(15,31,23,0.35)';
}

export default function DistrictMap({ polygons, visited, wishlist, selectedId, onDistrictPress }: Props) {
  const mapRef = useRef<MapView>(null);

  const handlePress = useCallback((districtId: string) => {
    onDistrictPress(districtId);
  }, [onDistrictPress]);

  return (
    <MapView
      ref={mapRef}
      style={StyleSheet.absoluteFill}
      provider={PROVIDER_DEFAULT}
      initialRegion={BD_REGION}
      minZoomLevel={6}
      maxZoomLevel={12}
      mapType="terrain"
      showsCompass={false}
      showsScale={false}
      toolbarEnabled={false}
    >
      {polygons.map((poly, i) => {
        const fillColor = getFillColor(poly.districtId, visited, wishlist, selectedId);
        const strokeColor = getStrokeColor(poly.districtId, visited, wishlist, selectedId);
        const isSelected = selectedId === poly.districtId;
        return (
          <Polygon
            key={`${poly.districtId}-${i}`}
            coordinates={poly.rings[0]}
            holes={poly.rings.slice(1)}
            fillColor={`${fillColor}CC`}
            strokeColor={strokeColor}
            strokeWidth={isSelected ? 2.5 : 0.8}
            tappable
            onPress={() => handlePress(poly.districtId)}
          />
        );
      })}
    </MapView>
  );
}
