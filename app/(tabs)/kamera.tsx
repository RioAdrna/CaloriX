import { Image } from 'expo-image';
import { Platform, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import * as ImagePicker from 'expo-image-picker'; 
import * as Linking from 'expo-linking'; // Ditambahkan untuk akses Settings

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';

export default function KameraScreen() {
  
  const handlePickImage = async (source: 'camera' | 'library') => {
    let result;

    try {
      if (source === 'camera') {
        // Cek status izin kamera saat ini
        const cameraStatus = await ImagePicker.getCameraPermissionsAsync();
        
        // Jika belum diizinkan, minta izin
        if (cameraStatus.status !== 'granted') {
          const request = await ImagePicker.requestCameraPermissionsAsync();
          
          // Jika user tetap menolak (baik sekali atau permanen)
          if (request.status !== 'granted') {
            Alert.alert(
              'Izin Kamera Diperlukan',
              'Kami butuh akses kamera untuk memindai makanan. Silakan aktifkan di pengaturan aplikasi.',
              [
                { text: 'Batal', style: 'cancel' },
                { text: 'Buka Pengaturan', onPress: () => Linking.openSettings() }
              ]
            );
            return;
          }
        }

        result = await ImagePicker.launchCameraAsync({
          allowsEditing: true,
          aspect: [1, 1], 
          quality: 0.8,
        });
      } else {
        // Cek status izin galeri saat ini
        const libraryStatus = await ImagePicker.getMediaLibraryPermissionsAsync();
        
        // Jika belum diizinkan, minta izin
        if (libraryStatus.status !== 'granted') {
          const request = await ImagePicker.requestMediaLibraryPermissionsAsync();
          
          if (request.status !== 'granted') {
            Alert.alert(
              'Izin Galeri Diperlukan',
              'Kami butuh akses galeri untuk memilih foto makanan. Silakan aktifkan di pengaturan aplikasi.',
              [
                { text: 'Batal', style: 'cancel' },
                { text: 'Buka Pengaturan', onPress: () => Linking.openSettings() }
              ]
            );
            return;
          }
        }

        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          allowsEditing: true,
          aspect: [1, 1],
          quality: 0.8,
        });
      }

      if (!result.canceled) {
        const imageUri = result.assets[0].uri;
        console.log('Gambar siap diproses:', imageUri);
        
        Alert.alert(
          'Gambar Berhasil Dimuat', 
          'AI CaloriX sedang menganalisis kandungan gizi makanan Anda...'
        );
      }
    } catch (error) {
      Alert.alert('Error', 'Terjadi kesalahan saat mencoba mengakses gambar.');
      console.error(error);
    }
  };

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A0E8F0', dark: '#1B4D3E' }}
      headerImage={
        <IconSymbol
          size={310}
          color="rgba(255,255,255,0.4)"
          name="camera.viewfinder"
          style={styles.headerImage}
        />
      }>
      
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={styles.mainTitle}>Scan Makanan</ThemedText>
      </ThemedView>

      <ThemedText style={styles.description}>
        Ambil foto makanan Anda atau pilih dari galeri untuk mulai mendeteksi kandungan gizi secara otomatis.
      </ThemedText>

      <ThemedView style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.actionButton} 
          onPress={() => handlePickImage('camera')}
          activeOpacity={0.8}>
          <IconSymbol name="camera.fill" size={28} color="#1B4D3E" />
          <ThemedText style={styles.buttonText}>Ambil Foto</ThemedText>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.secondaryButton]} 
          onPress={() => handlePickImage('library')}
          activeOpacity={0.8}>
          <IconSymbol name="photo.fill" size={28} color="#fff" />
          <ThemedText style={[styles.buttonText, { color: '#fff' }]}>Pilih Dari Galeri</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      <ThemedView style={styles.infoBox}>
        <ThemedText style={styles.infoText}>
          💡 <ThemedText style={{fontWeight: 'bold'}}>Tips:</ThemedText> Pastikan cahaya terang dan makanan terlihat jelas tanpa terhalang objek lain untuk hasil akurasi maksimal.
        </ThemedText>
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
    marginBottom: 10,
    marginTop: 10,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 35,
    opacity: 0.6,
  },
  buttonContainer: {
    gap: 16,
  },
  actionButton: {
    backgroundColor: '#A0E8F0',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 20,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  secondaryButton: {
    backgroundColor: '#1B4D3E',
    borderWidth: 0,
  },
  buttonText: {
    color: '#1B4D3E',
    fontSize: 17,
    fontWeight: '700',
  },
  infoBox: {
    marginTop: 40,
    padding: 20,
    backgroundColor: 'rgba(27, 77, 62, 0.05)',
    borderRadius: 15,
    borderWidth: 1,
    borderColor: 'rgba(27, 77, 62, 0.1)',
  },
  infoText: {
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 20,
    color: '#555',
  },
});