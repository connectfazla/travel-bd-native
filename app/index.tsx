import React, { useState, useCallback, useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import DistrictMap from '../components/DistrictMap';
import DetailSheet from '../components/DetailSheet';
import DistrictListSheet from '../components/DistrictListSheet';
import { PassportForm, type PassportData } from '../components/PassportCard';
import { useDistrictPolygons } from '../hooks/useDistricts';
import { useJourney } from '../hooks/useJourney';
import { DISTRICTS, type District } from '../data/districts';
import { TOURIST_SPOTS } from '../data/spots';
import { Colors } from '../constants/theme';

export default function MapScreen() {
  const { polygons, ready } = useDistrictPolygons();
  const { visited, wishlist, markVisited, markWishlist, reset } = useJourney();
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [showPassportForm, setShowPassportForm] = useState(false);
  const [passport, setPassport] = useState<PassportData | null>(null);
  const router = useRouter();

  const handleDistrictPress = useCallback((districtId: string) => {
    const d = DISTRICTS.find((x) => x.id === districtId);
    if (d) setSelectedDistrict(d);
  }, []);

  const handleSelectFromList = useCallback((d: District) => {
    setSelectedDistrict(d);
  }, []);

  const districtSpots = useMemo(
    () => selectedDistrict ? TOURIST_SPOTS.filter((s) => s.districtId === selectedDistrict.id) : [],
    [selectedDistrict]
  );

  const handleSavePassport = useCallback((data: PassportData) => {
    setPassport(data);
    setShowPassportForm(false);
    router.push({ pathname: '/passport', params: { data: JSON.stringify(data) } });
  }, [router]);

  if (showPassportForm) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <PassportForm
          visited={visited}
          wishlist={wishlist}
          onSubmit={handleSavePassport}
          onCancel={() => setShowPassportForm(false)}
        />
      </SafeAreaView>
    );
  }

  return (
    <View style={styles.container}>
      {/* Full-screen map */}
      <DistrictMap
        polygons={polygons}
        visited={visited}
        wishlist={wishlist}
        selectedId={selectedDistrict?.id ?? null}
        onDistrictPress={handleDistrictPress}
      />

      {/* Loading overlay */}
      {!ready && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color={Colors.paper} />
          <Text style={styles.loadingText}>Loading districts…</Text>
        </View>
      )}

      {/* Floating header */}
      <SafeAreaView edges={['top']} style={styles.header} pointerEvents="box-none">
        <View style={styles.headerInner} pointerEvents="auto">
          {/* Logo */}
          <View style={styles.logo}>
            <View style={styles.logoIcon}>
              <Text style={styles.logoIconText}>✦</Text>
            </View>
            <View>
              <Text style={styles.logoText}>Travel<Text style={styles.logoBd}>.bd</Text></Text>
              <Text style={styles.logoSub}>Since 2024</Text>
            </View>
          </View>

          {/* Quick stats */}
          <View style={styles.headerStats}>
            {visited.length > 0 && (
              <View style={styles.statChip}>
                <View style={[styles.statDot, { backgroundColor: Colors.moss }]} />
                <Text style={styles.statChipText}>{visited.length}</Text>
              </View>
            )}
            {wishlist.length > 0 && (
              <View style={[styles.statChip, { backgroundColor: `${Colors.terracotta}18` }]}>
                <View style={[styles.statDot, { backgroundColor: Colors.terracotta }]} />
                <Text style={[styles.statChipText, { color: Colors.rust }]}>{wishlist.length}</Text>
              </View>
            )}
          </View>
        </View>
      </SafeAreaView>

      {/* Map legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}><View style={[styles.legendSwatch, { backgroundColor: Colors.districtVisited }]} /><Text style={styles.legendText}>visited</Text></View>
        <View style={styles.legendItem}><View style={[styles.legendSwatch, { backgroundColor: Colors.districtWishlist }]} /><Text style={styles.legendText}>wishlist</Text></View>
        <View style={styles.legendItem}><View style={[styles.legendSwatch, { backgroundColor: Colors.districtDefault, borderWidth: 1, borderColor: `${Colors.ink}30` }]} /><Text style={styles.legendText}>unmarked</Text></View>
      </View>

      {/* District list bottom sheet (always visible) */}
      <DistrictListSheet
        visited={visited}
        wishlist={wishlist}
        onSelectDistrict={handleSelectFromList}
        onSavePress={() => setShowPassportForm(true)}
      />

      {/* Detail sheet — slides up when district selected */}
      <DetailSheet
        district={selectedDistrict}
        spots={districtSpots}
        visited={visited}
        wishlist={wishlist}
        onMarkVisited={() => selectedDistrict && markVisited(selectedDistrict)}
        onMarkWishlist={() => selectedDistrict && markWishlist(selectedDistrict)}
        onClose={() => setSelectedDistrict(null)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: Colors.paper },
  container: { flex: 1, backgroundColor: Colors.mapBg },
  loadingOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: `${Colors.mapBg}CC`, alignItems: 'center', justifyContent: 'center', gap: 12 },
  loadingText: { color: Colors.paper, fontSize: 14, opacity: 0.7 },
  // Floating header
  header: { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10, pointerEvents: 'box-none' },
  headerInner: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginHorizontal: 16, marginTop: 8, backgroundColor: `${Colors.paper}F0`, borderRadius: 100, paddingHorizontal: 16, paddingVertical: 10, shadowColor: Colors.ink, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.12, shadowRadius: 8, elevation: 4 },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoIcon: { width: 32, height: 32, borderRadius: 16, backgroundColor: Colors.mossDeep, alignItems: 'center', justifyContent: 'center' },
  logoIconText: { color: Colors.paper, fontSize: 14 },
  logoText: { fontSize: 16, fontWeight: '800', color: Colors.ink, letterSpacing: -0.3 },
  logoBd: { color: Colors.terracotta, fontStyle: 'italic', fontWeight: '500' },
  logoSub: { fontSize: 8, textTransform: 'uppercase', letterSpacing: 2, color: `${Colors.ink}55` },
  headerStats: { flexDirection: 'row', gap: 6 },
  statChip: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: `${Colors.moss}18`, borderRadius: 100, paddingHorizontal: 10, paddingVertical: 5 },
  statDot: { width: 6, height: 6, borderRadius: 3 },
  statChipText: { fontSize: 12, fontWeight: '600', color: Colors.mossDeep },
  // Legend
  legend: { position: 'absolute', bottom: '20%', left: 16, flexDirection: 'row', gap: 10, backgroundColor: `${Colors.paper}F0`, borderRadius: 100, paddingHorizontal: 12, paddingVertical: 7, shadowColor: Colors.ink, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2, zIndex: 5 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendSwatch: { width: 10, height: 10, borderRadius: 2 },
  legendText: { fontSize: 11, color: `${Colors.ink}80`, fontWeight: '500' },
});
