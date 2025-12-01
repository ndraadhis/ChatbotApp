import React from 'react';
import { StyleSheet, View } from 'react-native';

// Import komponen ChatScreen yang telah kita buat
// PASTIKAN PATH INI SESUAI dengan lokasi file ChatScreen Anda!
import ChatScreen from '../../src/screens/ChatScreen'; 

// Hapus semua import komponen template yang tidak digunakan (Image, ParallaxScrollView, ThemedText, Link, dll.)

export default function HomeScreen() { 
  return (
    // Gunakan View sederhana untuk memastikan ChatScreen memenuhi seluruh layar
    <View style={styles.container}>
      {/* Merender ChatScreen sebagai komponen utama. 
        Ini akan menggantikan seluruh tampilan template sambutan.
      */}
      <ChatScreen />
    </View>
  );
}

// Hanya mempertahankan style minimal untuk container utama
const styles = StyleSheet.create({
  container: {
    flex: 1, // Penting: Memastikan ChatScreen memenuhi seluruh layar yang tersedia
    // Anda bisa menambahkan warna latar belakang di sini, misalnya: backgroundColor: '#FFFFFF'
  },
  // Hapus semua style lama (titleContainer, stepContainer, reactLogo)
});