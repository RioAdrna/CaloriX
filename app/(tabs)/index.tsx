import { Image } from 'expo-image';
import { ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  return (
    // Menggunakan ThemedView sebagai container utama agar mendukung Dark Mode
    <ThemedView style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Header Section - Langsung di atas tanpa space kosong */}
        <ThemedView style={styles.headerContainer}>
          <ThemedView style={styles.profileInfo}>
            <ThemedView style={styles.avatarBorder}>
           <ThemedView style={styles.avatarPlaceholder}>
  <Image
    source={require('@/assets/images/Logo-CaloriX.png')} // Ganti dengan path foto Anda
    style={styles.avatarImage}
    contentFit="cover"
  />
</ThemedView>
            </ThemedView>
            <ThemedView style={{ marginLeft: 15 }}>
              <ThemedView style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: 'transparent' }}>
                <ThemedText style={styles.titleText}>Halo, Rio Adriana!</ThemedText>
                <ThemedText style={{ fontSize: 22, marginLeft: 5 }}>👋</ThemedText>
              </ThemedView>
              <ThemedText style={styles.subtitleText}>Sudah makan apa hari ini?</ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Main Dashboard Card */}
        <ThemedView style={styles.mainGreenCard}>
          <ThemedView style={styles.topCardRow}>
            <ThemedView style={styles.circleProgressContainer}>
              <ThemedView style={styles.innerCircle}>
                <ThemedText style={styles.calorieCount}>1,250</ThemedText>
                <ThemedText style={styles.calorieSub}>/ 2,000 kkal</ThemedText>
              </ThemedView>
            </ThemedView>

            <ThemedView style={{ flex: 1, marginLeft: 20, backgroundColor: 'transparent' }}>
              <ThemedText style={styles.cardHeading}>Kalori Hari Ini</ThemedText>
              <ThemedText style={styles.percentText}>62%</ThemedText>
              <ThemedView style={styles.progressTrack}>
                <ThemedView style={[styles.progressFill, { width: '62.5%' }]} />
              </ThemedView>
              <ThemedText style={styles.targetStatus}>
                Target harianmu tercapai: <ThemedText style={{ fontWeight: 'bold', color: '#fff' }}>Baik!</ThemedText>
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.macroContainer}>
            <ThemedView style={styles.macroBox}>
              <ThemedText style={styles.macroEmoji}>🥩</ThemedText>
              <ThemedText style={styles.macroTitle}>Protein</ThemedText>
            </ThemedView>
            <ThemedView style={styles.macroBox}>
              <ThemedText style={styles.macroEmoji}>🍞</ThemedText>
              <ThemedText style={styles.macroTitle}>Karbo</ThemedText>
            </ThemedView>
            <ThemedView style={styles.macroBox}>
              <ThemedText style={styles.macroEmoji}>🥑</ThemedText>
              <ThemedText style={styles.macroTitle}>Lemak</ThemedText>
            </ThemedView>
          </ThemedView>
        </ThemedView>

        {/* Quick Actions */}
        <ThemedText style={styles.sectionLabel}>Quick Actions</ThemedText>
        <ThemedView style={styles.actionGrid}>
          <TouchableOpacity style={styles.btnBlue}>
            <ThemedText style={styles.btnIcon}>📸</ThemedText>
            <ThemedText style={styles.btnLabelDark}>Foto Makanan</ThemedText>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnGreenDark}>
            <ThemedText style={styles.btnIcon}>🍃</ThemedText>
            <ThemedText style={styles.btnLabelLight}>Catat Manual</ThemedText>
          </TouchableOpacity>
        </ThemedView>

        {/* Insights Section */}
        <ThemedText style={styles.sectionLabel}>Today's Insights</ThemedText>
        <ThemedView style={styles.insightsGrid}>
          <ThemedView style={[styles.insightBox, { backgroundColor: '#C5E1A5' }]}>
            <ThemedText style={styles.insightTag}>💧 Air</ThemedText>
            <ThemedText style={styles.insightValue}>1.5L / 2.00</ThemedText>
          </ThemedView>
          <ThemedView style={[styles.insightBox, { backgroundColor: '#80DEEA' }]}>
            <ThemedText style={styles.insightTag}>👣 Langkah</ThemedText>
            <ThemedText style={styles.insightValue}>7,500 / 1000</ThemedText>
          </ThemedView>
          <ThemedView style={[styles.insightBox, { backgroundColor: '#F5F5F5', flex: 1.2 }]}>
            <ThemedText style={styles.instructionTitle}>Instruksi Cepat</ThemedText>
            <ThemedText style={styles.instructionBody} numberOfLines={2}>
              Tuliskan makan dolor ing pest ttan...
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 60, // Menyesuaikan dengan area aman (Safe Area) di atas
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  headerContainer: {
    paddingVertical: 10,
    backgroundColor: 'transparent',
    marginBottom: 10,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
 avatarBorder: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    borderWidth: 2,
    borderColor: '#4CAF50',
    padding: 2,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  avatarPlaceholder: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', 
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  titleText: { fontSize: 24, fontWeight: 'bold' },
  subtitleText: { fontSize: 14, color: '#666' },
  mainGreenCard: {
    backgroundColor: '#1B4D3E',
    borderRadius: 25,
    padding: 20,
    elevation: 5,
  },
  topCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'transparent',
    marginBottom: 20,
  },
  circleProgressContainer: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 6,
    borderColor: '#76FF03',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: { alignItems: 'center', backgroundColor: 'transparent' },
  calorieCount: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  calorieSub: { color: '#A8E6CF', fontSize: 9 },
  cardHeading: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  percentText: { color: '#fff', fontSize: 13, marginVertical: 2 },
  progressTrack: { height: 8, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: '100%', backgroundColor: '#76FF03' },
  targetStatus: { color: '#A8E6CF', fontSize: 11, marginTop: 5 },
  macroContainer: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'transparent' },
  macroBox: { width: '31%', backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 15, padding: 12, alignItems: 'center' },
  macroEmoji: { fontSize: 20, marginBottom: 4 },
  macroTitle: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  sectionLabel: { fontSize: 16, fontWeight: 'bold', marginTop: 25, marginBottom: 15 },
  actionGrid: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'transparent' },
  btnBlue: { flex: 1, flexDirection: 'row', backgroundColor: '#A0E8F0', padding: 15, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  btnGreenDark: { flex: 1, flexDirection: 'row', backgroundColor: '#2D6A4F', padding: 15, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  btnIcon: { fontSize: 18, marginRight: 8 },
  btnLabelDark: { color: '#1B4D3E', fontWeight: 'bold' },
  btnLabelLight: { color: '#fff', fontWeight: 'bold' },
  insightsGrid: { flexDirection: 'row', justifyContent: 'space-between', backgroundColor: 'transparent', marginBottom: 10, gap: 8 },
  insightBox: { flex: 1, padding: 12, borderRadius: 15, minHeight: 80 },
  insightTag: { fontSize: 11, fontWeight: 'bold', marginBottom: 4 },
  insightValue: { fontSize: 11, fontWeight: 'bold' },
  instructionTitle: { fontSize: 10, fontWeight: 'bold', color: '#333' },
  instructionBody: { fontSize: 8, color: '#666', marginTop: 2 },
});