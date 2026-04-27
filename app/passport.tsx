import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { PassportView, type PassportData } from '../components/PassportCard';
import { Colors } from '../constants/theme';

export default function PassportScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const router = useRouter();

  let passport: PassportData | null = null;
  try { passport = data ? JSON.parse(data) : null; } catch { passport = null; }

  if (!passport) {
    router.back();
    return null;
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <PassportView
        passport={passport}
        onBack={() => router.back()}
        onReset={() => router.back()}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.paper },
});
