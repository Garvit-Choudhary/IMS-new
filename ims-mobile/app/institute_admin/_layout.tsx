// app/institute_admin/_layout.tsx
import React, { useEffect, useState } from 'react';
import { Slot, useRouter } from 'expo-router';
import * as SecureStore from 'expo-secure-store';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../../store/authStore';

export default function InstituteAdminLayout() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const setAuth = useAuthStore((s:any) => s.setAuth);

  useEffect(() => {
    (async () => {
      const token = await SecureStore.getItemAsync('token');
      const role = await SecureStore.getItemAsync('role');
      const userId = await SecureStore.getItemAsync('userId');
      const username = await SecureStore.getItemAsync('username');
      if (!token || role !== 'institute_admin') {
        router.replace('/(auth)/login');
        return;
      }
      setAuth({ token, role, userId: userId ?? '', username: username ?? '' });
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return <Slot />;
}
