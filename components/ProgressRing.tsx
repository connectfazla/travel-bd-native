import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Colors } from '../constants/theme';

interface Props { count: number; total: number; size?: number }

export default function ProgressRing({ count, total, size = 72 }: Props) {
  const r = size / 2 - 5;
  const circ = 2 * Math.PI * r;
  const pct = total ? count / total : 0;
  const offset = circ - pct * circ;
  const cx = size / 2;

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size}>
        <Circle cx={cx} cy={cx} r={r} stroke="rgba(15,31,23,0.08)" strokeWidth={4} fill="none" />
        <Circle
          cx={cx} cy={cx} r={r}
          stroke={Colors.terracotta} strokeWidth={4} fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circ} ${circ}`}
          strokeDashoffset={offset}
          rotation="-90"
          origin={`${cx}, ${cx}`}
        />
      </Svg>
      <View style={styles.label}>
        <Text style={styles.count}>{count}</Text>
        <Text style={styles.of}>of {total}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: 'relative', alignItems: 'center', justifyContent: 'center' },
  label: { position: 'absolute', alignItems: 'center' },
  count: { fontSize: 20, fontWeight: '700', color: Colors.ink, lineHeight: 24 },
  of: { fontSize: 9, textTransform: 'uppercase', letterSpacing: 1, color: `${Colors.ink}80`, marginTop: 1 },
});
