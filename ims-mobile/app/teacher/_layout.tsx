// app/teacher/_layout.tsx
import React, { useEffect, useState } from 'react';
import { Slot, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../../store/authStore';

export default function TeacherLayout() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const token = await SecureStore.getItemAsync('token');
      const role = await SecureStore.getItemAsync('role');
      const userId = await SecureStore.getItemAsync('userId');
      const username = await SecureStore.getItemAsync('username');

      if (!token || role !== 'teacher') {
        router.replace('/(auth)/login');
        return;
      }

      // store into Zustand so all services work correctly
      await setAuth({
        token,
        role,
        userId: userId ?? '',
        username: username ?? '',
      });

      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return <Slot />;
}
