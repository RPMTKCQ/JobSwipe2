import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ScreenName, ScreenProps } from '../types/navigation';

export default function Header({ onNavigate, showBack, backScreen }: ScreenProps & { showBack?: boolean, backScreen?: ScreenName }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        {showBack && backScreen && (
          <TouchableOpacity 
            style={styles.backIconButton}
            onPress={() => onNavigate(backScreen)}
          >
            <Text style={styles.backIconText}>←</Text>
          </TouchableOpacity>
        )}
        <View style={styles.headerIcon}>
          <Text style={styles.headerIconText}>JS</Text>
        </View>
        <Text style={styles.headerText}>JobSwipe</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: '#1e3a8a', padding: 20 },
  headerContent: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', position: 'relative', gap: 12 },
  headerText: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  headerIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
  headerIconText: { color: '#1e3a8a', fontWeight: 'bold' },
  backIconButton: { position: 'absolute', left: 0, padding: 8 },
  backIconText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
});
