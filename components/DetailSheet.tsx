import React, { useCallback, useMemo, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import BottomSheet, { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { Colors } from '../constants/theme';
import type { District } from '../data/districts';
import type { TouristSpot } from '../data/spots';

interface Props {
  district: District | null;
  spots: TouristSpot[];
  visited: string[];
  wishlist: string[];
  onMarkVisited: () => void;
  onMarkWishlist: () => void;
  onClose: () => void;
}

export default function DetailSheet({ district, spots, visited, wishlist, onMarkVisited, onMarkWishlist, onClose }: Props) {
  const sheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['45%', '80%'], []);

  const isVisited = district ? visited.includes(district.id) : false;
  const isWish = district ? wishlist.includes(district.id) : false;

  useEffect(() => {
    if (district) {
      sheetRef.current?.snapToIndex(0);
    } else {
      sheetRef.current?.close();
    }
  }, [district]);

  const handleSheetChange = useCallback((index: number) => {
    if (index === -1) onClose();
  }, [onClose]);

  if (!district) return null;

  return (
    <BottomSheet
      ref={sheetRef}
      index={0}
      snapPoints={snapPoints}
      onChange={handleSheetChange}
      enablePanDownToClose
      backgroundStyle={styles.sheetBg}
      handleIndicatorStyle={styles.handle}
    >
      <BottomSheetScrollView contentContainerStyle={styles.content}>
        {/* Header band */}
        <View style={styles.headerBand}>
          <Text style={styles.division}>{district.division} Division</Text>
          <Text style={styles.districtName}>{district.name}</Text>
          {district.nameBn && <Text style={styles.districtNameBn}>{district.nameBn}</Text>}
          {district.tagline && (
            <Text style={styles.tagline}>"{district.tagline}"</Text>
          )}
        </View>

        {/* Action buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.btn, isVisited ? styles.btnVisited : styles.btnOutline]}
            onPress={onMarkVisited}
            activeOpacity={0.75}
          >
            <Text style={[styles.btnText, isVisited ? styles.btnTextActive : styles.btnTextOutline]}>
              {isVisited ? '✓ Visited' : '+ Mark visited'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, isWish ? styles.btnWish : styles.btnOutline]}
            onPress={onMarkWishlist}
            activeOpacity={0.75}
          >
            <Text style={[styles.btnText, isWish ? styles.btnTextActive : styles.btnTextOutline]}>
              {isWish ? '♥ Wished' : '♡ Add wish'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Coordinates */}
        <Text style={styles.coords}>
          {district.lat.toFixed(2)}°N, {district.lng.toFixed(2)}°E
        </Text>

        {/* Spots */}
        {spots.length > 0 && (
          <View style={styles.spotsSection}>
            <Text style={styles.spotsHeader}>— Tourist spots</Text>
            {spots.map((s) => (
              <View key={s.id} style={styles.spotRow}>
                <Text style={styles.spotEmoji}>{s.emoji}</Text>
                <View style={styles.spotInfo}>
                  <Text style={styles.spotName}>{s.name}</Text>
                  <Text style={styles.spotDesc}>{s.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </BottomSheetScrollView>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sheetBg: { backgroundColor: Colors.paper, borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  handle: { backgroundColor: `${Colors.ink}30`, width: 40 },
  content: { paddingBottom: 40 },
  headerBand: {
    marginHorizontal: 20, marginTop: 8, marginBottom: 16,
    padding: 18, borderRadius: 16,
    backgroundColor: Colors.mossDeep,
  },
  division: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, color: 'rgba(245,241,232,0.65)', marginBottom: 4 },
  districtName: { fontSize: 28, fontWeight: '800', color: Colors.paper, letterSpacing: -0.5 },
  districtNameBn: { fontSize: 18, color: 'rgba(245,241,232,0.8)', marginTop: 2 },
  tagline: { fontSize: 13, color: 'rgba(245,241,232,0.7)', fontStyle: 'italic', marginTop: 6 },
  actions: { flexDirection: 'row', gap: 10, marginHorizontal: 20, marginBottom: 12 },
  btn: { flex: 1, paddingVertical: 12, borderRadius: 100, alignItems: 'center' },
  btnOutline: { borderWidth: 1.5, borderColor: `${Colors.ink}22` },
  btnVisited: { backgroundColor: Colors.moss },
  btnWish: { backgroundColor: Colors.terracotta },
  btnText: { fontSize: 14, fontWeight: '600' },
  btnTextActive: { color: Colors.paper },
  btnTextOutline: { color: `${Colors.ink}99` },
  coords: { fontSize: 11, color: `${Colors.ink}55`, marginHorizontal: 20, marginBottom: 16 },
  spotsSection: { marginHorizontal: 20 },
  spotsHeader: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, color: `${Colors.ink}55`, marginBottom: 12 },
  spotRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingVertical: 10, borderTopWidth: 1, borderTopColor: `${Colors.ink}08` },
  spotEmoji: { fontSize: 20, lineHeight: 26 },
  spotInfo: { flex: 1 },
  spotName: { fontSize: 14, fontWeight: '600', color: Colors.ink },
  spotDesc: { fontSize: 12, color: `${Colors.ink}70`, marginTop: 2 },
});
