import { Tabs } from 'expo-router';
import React from 'react';

// --- Import Komponen Custom ---
// Asumsi path import komponen custom Anda sudah benar
import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false, // Menyembunyikan header navigasi bawaan
        tabBarButton: HapticTab, // Menggunakan komponen tab button custom
      }}>
      
      {/* 1. Tab CHAT (Menggantikan Home/index) */}
      <Tabs.Screen
        name="index" // Rute ini me-render file 'index.tsx' (yang kini berisi ChatScreen)
        options={{
          title: 'Chatbot', // Judul yang tampil di tab bar
          // Mengganti ikon menjadi ikon chat
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="message.fill" color={color} />,
        }}
      />
      
      {/* OPSIONAL: Hapus bagian di bawah ini jika Anda hanya ingin satu tab (Chatbot). 
        Jika dipertahankan, pastikan file 'explore.tsx' masih ada.
      */}
      <Tabs.Screen
        name="explore" 
        options={{
          title: 'Explore',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        }}
      />
      
    </Tabs>
  );
}