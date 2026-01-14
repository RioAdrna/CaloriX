import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Collapsible } from '@/components/ui/collapsible';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#C8E6C9', dark: '#1B5E20' }}
      headerImage={
        <IconSymbol
          size={310}
          color="rgba(255,255,255,0.2)"
          name="chart.bar.fill"
          style={styles.headerImage}
        />
      }>
      
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={{ fontFamily: Fonts.rounded }}>Statistik Gizi</ThemedText>
      </ThemedView>

      <ThemedView style={styles.infoBox}>
        <ThemedText style={styles.infoText}>
          Berdasarkan aktivitasmu, kamu membakar <ThemedText type="defaultSemiBold">450 kkal</ThemedText> ekstra hari ini! 🏃‍♂️
        </ThemedText>
      </ThemedView>

      <Collapsible title="📊 Analisis Mingguan">
        <ThemedText>Senin: 1,800 kkal</ThemedText>
        <ThemedText>Selasa: 2,100 kkal</ThemedText>
        <ThemedText type="defaultSemiBold">Rata-rata: 1,950 kkal</ThemedText>
      </Collapsible>

      <Collapsible title="👤 Profil Fisik">
        <ThemedView style={styles.row}>
          <ThemedText>Berat: <ThemedText type="defaultSemiBold">65 kg</ThemedText></ThemedText>
          <ThemedText>Tinggi: <ThemedText type="defaultSemiBold">170 cm</ThemedText></ThemedText>
        </ThemedView>
        <ThemedText>BMI: <ThemedText type="defaultSemiBold">22.5 (Normal)</ThemedText></ThemedText>
      </Collapsible>

      <Collapsible title="📸 Riwayat Scan">
        <ThemedView style={styles.historyItem}>
          <Image
            source={require('@/assets/images/react-logo.png')}
            style={styles.historyThumb}
          />
          <ThemedView>
            <ThemedText type="defaultSemiBold">Soto Ayam</ThemedText>
            <ThemedText>350 kkal • 12:30 WIB</ThemedText>
          </ThemedView>
        </ThemedView>
      </Collapsible>

      <ThemedView style={styles.footer}>
        <ExternalLink href="https://expo.dev">
          <ThemedText type="link">Ekspor Data Nutrisi (.pdf)</ThemedText>
        </ExternalLink>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    marginBottom: 15,
  },
  infoBox: {
    backgroundColor: '#FFECB3',
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  infoText: {
    color: '#5D4037',
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
  },
  historyThumb: {
    width: 50,
    height: 50,
    borderRadius: 8,
    backgroundColor: '#ddd',
  },
  footer: {
    marginTop: 30,
    alignItems: 'center',
    paddingBottom: 50,
  },
});