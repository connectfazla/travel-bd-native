import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Colors } from '../constants/theme';
import { DISTRICTS } from '../data/districts';
import { rankLabel } from '../hooks/useJourney';
import ProgressRing from './ProgressRing';

export interface PassportData {
  name: string;
  homeDistrict: string;
  createdAt: string;
  visited: string[];
  wishlist: string[];
}

interface FormProps {
  visited: string[];
  wishlist: string[];
  onSubmit: (data: PassportData) => void;
  onCancel: () => void;
}

export function PassportForm({ visited, wishlist, onSubmit, onCancel }: FormProps) {
  const [name, setName] = useState('');
  const [home, setHome] = useState('');

  const handleSubmit = () => {
    if (!name.trim()) return;
    onSubmit({ name: name.trim(), homeDistrict: home || 'Bangladesh', createdAt: new Date().toISOString(), visited, wishlist });
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.formWrap}>
      <ScrollView contentContainerStyle={styles.formContent} keyboardShouldPersistTaps="handled">
        <Text style={styles.formEyebrow}>Your passport</Text>
        <Text style={styles.formTitle}>Name your journey</Text>
        <Text style={styles.formSub}>Save your Bangladesh map and keep tracking.</Text>

        <View style={styles.summaryBox}>
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNum}>{visited.length}</Text>
            <Text style={styles.summaryLabel}>visited</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={[styles.summaryNum, { color: Colors.rust }]}>{wishlist.length}</Text>
            <Text style={styles.summaryLabel}>wished</Text>
          </View>
          <View style={styles.summaryDivider} />
          <View style={styles.summaryItem}>
            <Text style={styles.summaryNum}>{Math.round(visited.length / DISTRICTS.length * 100)}%</Text>
            <Text style={styles.summaryLabel}>explored</Text>
          </View>
        </View>

        <Text style={styles.fieldLabel}>Your name</Text>
        <TextInput
          style={styles.fieldInput}
          placeholder="e.g. Rafsan Ahmed"
          placeholderTextColor={`${Colors.ink}55`}
          value={name}
          onChangeText={setName}
          autoCorrect={false}
        />

        <Text style={styles.fieldLabel}>Home district (optional)</Text>
        <TextInput
          style={styles.fieldInput}
          placeholder="e.g. Sylhet"
          placeholderTextColor={`${Colors.ink}55`}
          value={home}
          onChangeText={setHome}
          autoCorrect={false}
        />

        <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit} activeOpacity={0.8}>
          <Text style={styles.submitText}>Create passport →</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={onCancel} style={styles.cancelBtn}>
          <Text style={styles.cancelText}>Keep exploring</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

interface ViewProps {
  passport: PassportData;
  onBack: () => void;
  onReset: () => void;
}

export function PassportView({ passport, onBack, onReset }: ViewProps) {
  const visitedDistricts = DISTRICTS.filter((d) => passport.visited.includes(d.id));
  const wishedDistricts = DISTRICTS.filter((d) => passport.wishlist.includes(d.id));
  const pct = Math.round((passport.visited.length / DISTRICTS.length) * 100);

  return (
    <ScrollView style={styles.passportWrap} contentContainerStyle={styles.passportContent}>
      {/* Passport card header */}
      <View style={styles.passportHeader}>
        <View style={styles.passportStamp}>
          <Text style={styles.passportStampLabel}>Issued</Text>
          <Text style={styles.passportStampDate}>
            {new Date(passport.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </Text>
        </View>
        <Text style={styles.passportEyebrow}>Travel.bd · Field Passport</Text>
        <Text style={styles.passportName}>{passport.name}</Text>
        <Text style={styles.passportHome}>Citizen of {passport.homeDistrict}</Text>
        <Text style={styles.passportRank}>{rankLabel(passport.visited.length)}</Text>

        <View style={styles.passportStats}>
          <View style={styles.pStat}>
            <Text style={styles.pStatNum}>{passport.visited.length}</Text>
            <Text style={styles.pStatLabel}>visited</Text>
          </View>
          <View style={styles.pStatDivider} />
          <View style={styles.pStat}>
            <Text style={styles.pStatNum}>{passport.wishlist.length}</Text>
            <Text style={styles.pStatLabel}>wished</Text>
          </View>
          <View style={styles.pStatDivider} />
          <View style={styles.pStat}>
            <Text style={styles.pStatNum}>{pct}<Text style={styles.pStatUnit}>%</Text></Text>
            <Text style={styles.pStatLabel}>explored</Text>
          </View>
        </View>
      </View>

      {/* Progress ring large */}
      <View style={styles.ringRow}>
        <ProgressRing count={passport.visited.length} total={DISTRICTS.length} size={100} />
        <Text style={styles.ringLabel}>{pct}% of Bangladesh explored</Text>
      </View>

      {/* Visited chips */}
      {visitedDistricts.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>— Districts visited</Text>
          <View style={styles.chips}>
            {visitedDistricts.map((d) => (
              <View key={d.id} style={[styles.chip, styles.chipVisited]}>
                <Text style={styles.chipTextVisited}>✓ {d.name}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      {/* Wishlist chips */}
      {wishedDistricts.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: Colors.rust }]}>— On the wishlist</Text>
          <View style={styles.chips}>
            {wishedDistricts.map((d) => (
              <View key={d.id} style={[styles.chip, styles.chipWish]}>
                <Text style={styles.chipTextWish}>♥ {d.name}</Text>
              </View>
            ))}
          </View>
        </View>
      )}

      <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.8}>
        <Text style={styles.backText}>← Back to map</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onReset} style={styles.resetBtn}>
        <Text style={styles.resetText}>Start new passport</Text>
      </TouchableOpacity>
      <Text style={styles.quote}>"Sometimes the most beautiful places are right around the corner."</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  // Form
  formWrap: { flex: 1, backgroundColor: Colors.paper },
  formContent: { padding: 24, paddingBottom: 48 },
  formEyebrow: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 2, color: Colors.terracotta, marginBottom: 6 },
  formTitle: { fontSize: 30, fontWeight: '800', color: Colors.ink, letterSpacing: -0.5 },
  formSub: { fontSize: 14, color: `${Colors.ink}70`, marginTop: 6, marginBottom: 20 },
  summaryBox: { flexDirection: 'row', backgroundColor: Colors.paperWarm, borderRadius: 16, padding: 16, marginBottom: 24, alignItems: 'center', justifyContent: 'space-around' },
  summaryItem: { alignItems: 'center' },
  summaryNum: { fontSize: 28, fontWeight: '800', color: Colors.mossDeep },
  summaryLabel: { fontSize: 11, color: `${Colors.ink}70`, marginTop: 2 },
  summaryDivider: { width: 1, height: 32, backgroundColor: `${Colors.ink}15` },
  fieldLabel: { fontSize: 11, textTransform: 'uppercase', letterSpacing: 1.5, color: `${Colors.ink}60`, marginBottom: 8, marginTop: 14 },
  fieldInput: { backgroundColor: Colors.paperWarm, borderRadius: 12, padding: 14, fontSize: 15, color: Colors.ink, borderWidth: 1, borderColor: `${Colors.ink}15` },
  submitBtn: { backgroundColor: Colors.mossDeep, borderRadius: 100, paddingVertical: 16, alignItems: 'center', marginTop: 28 },
  submitText: { color: Colors.paper, fontSize: 16, fontWeight: '700' },
  cancelBtn: { alignItems: 'center', marginTop: 14 },
  cancelText: { fontSize: 14, color: `${Colors.ink}60` },
  // Passport view
  passportWrap: { flex: 1, backgroundColor: Colors.paper },
  passportContent: { paddingBottom: 48 },
  passportHeader: { backgroundColor: Colors.mossDeep, padding: 28, paddingTop: 48, position: 'relative' },
  passportStamp: { position: 'absolute', top: 20, right: 20, width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: 'rgba(245,241,232,0.3)', alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-12deg' }] },
  passportStampLabel: { fontSize: 7, textTransform: 'uppercase', letterSpacing: 1.5, color: 'rgba(245,241,232,0.65)' },
  passportStampDate: { fontSize: 11, fontWeight: '700', color: Colors.paper },
  passportEyebrow: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 3, color: 'rgba(245,241,232,0.65)', marginBottom: 12 },
  passportName: { fontSize: 36, fontWeight: '800', color: Colors.paper, letterSpacing: -0.5 },
  passportHome: { fontSize: 14, color: 'rgba(245,241,232,0.75)', marginTop: 4 },
  passportRank: { fontSize: 13, color: Colors.ochre, marginTop: 8, fontWeight: '600' },
  passportStats: { flexDirection: 'row', marginTop: 20, paddingTop: 16, borderTopWidth: 1, borderTopColor: 'rgba(245,241,232,0.2)', alignItems: 'center' },
  pStat: { flex: 1, alignItems: 'center' },
  pStatNum: { fontSize: 28, fontWeight: '800', color: Colors.paper },
  pStatUnit: { fontSize: 16, fontWeight: '400' },
  pStatLabel: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: 'rgba(245,241,232,0.65)', marginTop: 2 },
  pStatDivider: { width: 1, height: 36, backgroundColor: 'rgba(245,241,232,0.2)' },
  ringRow: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 24, backgroundColor: Colors.paperWarm },
  ringLabel: { fontSize: 15, color: Colors.ink, fontWeight: '600', flex: 1 },
  section: { padding: 20, borderTopWidth: 1, borderTopColor: `${Colors.ink}08` },
  sectionTitle: { fontSize: 10, textTransform: 'uppercase', letterSpacing: 2, color: Colors.mossDeep, marginBottom: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 100 },
  chipVisited: { backgroundColor: `${Colors.moss}18` },
  chipTextVisited: { fontSize: 12, fontWeight: '600', color: Colors.mossDeep },
  chipWish: { backgroundColor: `${Colors.terracotta}18` },
  chipTextWish: { fontSize: 12, fontWeight: '600', color: Colors.rust },
  backBtn: { marginHorizontal: 20, marginTop: 8, backgroundColor: Colors.mossDeep, borderRadius: 100, paddingVertical: 15, alignItems: 'center' },
  backText: { color: Colors.paper, fontSize: 15, fontWeight: '700' },
  resetBtn: { alignItems: 'center', marginTop: 12 },
  resetText: { fontSize: 13, color: `${Colors.ink}60` },
  quote: { textAlign: 'center', fontSize: 12, color: `${Colors.ink}45`, fontStyle: 'italic', marginTop: 24, paddingHorizontal: 32 },
});
