import React, { useMemo, useRef, useCallback } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import BottomSheet, { BottomSheetFlatList, BottomSheetTextInput } from '@gorhom/bottom-sheet';
import { Colors } from '../constants/theme';
import { DISTRICTS, DIVISIONS, type District } from '../data/districts';
import ProgressRing from './ProgressRing';
import { rankLabel } from '../hooks/useJourney';

interface Props {
  visited: string[];
  wishlist: string[];
  onSelectDistrict: (d: District) => void;
  onSavePress: () => void;
}

export default function DistrictListSheet({ visited, wishlist, onSelectDistrict, onSavePress }: Props) {
  const sheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['18%', '55%', '92%'], []);
  const [search, setSearch] = React.useState('');
  const [division, setDivision] = React.useState('All');

  const filtered = useMemo(
    () => DISTRICTS.filter(
      (d) =>
        d.name.toLowerCase().includes(search.toLowerCase()) &&
        (division === 'All' || d.division === division)
    ),
    [search, division]
  );

  const renderItem = useCallback(({ item: d }: { item: District }) => {
    const isV = visited.includes(d.id);
    const isW = wishlist.includes(d.id);
    return (
      <TouchableOpacity style={styles.row} onPress={() => onSelectDistrict(d)} activeOpacity={0.6}>
        <View style={[styles.dot, isV ? styles.dotVisited : isW ? styles.dotWish : styles.dotEmpty]} />
        <View style={styles.rowInfo}>
          <Text style={styles.rowName}>{d.name}</Text>
          <Text style={styles.rowDiv}>{d.division}</Text>
        </View>
        {isV && <Text style={styles.badge}>visited</Text>}
        {isW && !isV && <Text style={[styles.badge, styles.badgeWish]}>wishlist</Text>}
      </TouchableOpacity>
    );
  }, [visited, wishlist, onSelectDistrict]);

  return (
    <BottomSheet
      ref={sheetRef}
      index={0}
      snapPoints={snapPoints}
      backgroundStyle={styles.sheetBg}
      handleIndicatorStyle={styles.handle}
    >
      {/* Stats row */}
      <View style={styles.statsRow}>
        <ProgressRing count={visited.length} total={DISTRICTS.length} size={64} />
        <View style={styles.statsText}>
          <Text style={styles.statsLabel}>Your map</Text>
          <Text style={styles.statsRank}>{rankLabel(visited.length)}</Text>
          <Text style={styles.statsPct}>{Math.round((visited.length / DISTRICTS.length) * 100)}% of Bangladesh</Text>
        </View>
        <TouchableOpacity
          onPress={onSavePress}
          disabled={visited.length + wishlist.length === 0}
          style={[styles.saveBtn, visited.length + wishlist.length === 0 && styles.saveBtnDisabled]}
          activeOpacity={0.75}
        >
          <Text style={styles.saveBtnText}>Save{'\n'}Journey</Text>
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <Text style={styles.searchIcon}>🔍</Text>
        <BottomSheetTextInput
          style={styles.searchInput}
          placeholder="Search districts…"
          placeholderTextColor={`${Colors.ink}55`}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Division chips */}
      <BottomSheetFlatList
        data={DIVISIONS}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(d) => d}
        style={styles.chips}
        contentContainerStyle={styles.chipsContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            key={item}
            onPress={() => setDivision(item)}
            style={[styles.chip, division === item && styles.chipActive]}
          >
            <Text style={[styles.chipText, division === item && styles.chipTextActive]}>{item}</Text>
          </TouchableOpacity>
        )}
      />

      {/* District list */}
      <BottomSheetFlatList
        data={filtered}
        keyExtractor={(d) => d.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={styles.sep} />}
      />
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  sheetBg: { backgroundColor: Colors.paper },
  handle: { backgroundColor: `${Colors.ink}30`, width: 40 },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 14 },
  statsText: { flex: 1 },
  statsLabel: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: `${Colors.ink}55` },
  statsRank: { fontSize: 18, fontWeight: '800', color: Colors.ink, letterSpacing: -0.3, marginTop: 2 },
  statsPct: { fontSize: 12, color: `${Colors.ink}70`, marginTop: 2 },
  saveBtn: { backgroundColor: Colors.mossDeep, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 100, alignItems: 'center' },
  saveBtnDisabled: { opacity: 0.35 },
  saveBtnText: { color: Colors.paper, fontSize: 11, fontWeight: '700', textAlign: 'center', letterSpacing: 0.3 },
  searchWrap: { flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginBottom: 8, backgroundColor: Colors.paperWarm, borderRadius: 12, paddingHorizontal: 12, height: 40 },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: Colors.ink },
  chips: { maxHeight: 38, marginBottom: 6 },
  chipsContent: { paddingHorizontal: 16, gap: 6 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100, backgroundColor: 'transparent' },
  chipActive: { backgroundColor: Colors.ink },
  chipText: { fontSize: 12, fontWeight: '500', color: `${Colors.ink}70` },
  chipTextActive: { color: Colors.paper },
  listContent: { paddingHorizontal: 16, paddingBottom: 32 },
  sep: { height: 1, backgroundColor: `${Colors.ink}07` },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: 11, gap: 10 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  dotVisited: { backgroundColor: Colors.moss },
  dotWish: { backgroundColor: Colors.terracotta },
  dotEmpty: { backgroundColor: `${Colors.ink}22` },
  rowInfo: { flex: 1 },
  rowName: { fontSize: 14, fontWeight: '600', color: Colors.ink },
  rowDiv: { fontSize: 11, color: `${Colors.ink}55`, marginTop: 1 },
  badge: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 1, color: Colors.mossDeep, fontWeight: '600' },
  badgeWish: { color: Colors.rust },
});
