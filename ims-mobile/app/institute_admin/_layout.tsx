// app/institute_admin/_layout.tsx
import React, { useEffect, useState } from 'react';
import { Slot, useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../../store/authStore';
import { getItem } from '../../utils/storage';

export default function InstituteAdminLayout() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const setAuth = useAuthStore((s:any) => s.setAuth);

  useEffect(() => {
    let isMounted = true;

    (async () => {
      try {
        const [token, role, userId, username] = await Promise.all([
          getItem('token'),
          getItem('role'),
          getItem('userId'),
          getItem('username'),
        ]);

        if (!token || role !== 'institute_admin') {
          router.replace('/(auth)/login');
          return;
        }

        await setAuth({ token, role, userId: userId ?? '', username: username ?? '' });
      } catch (err) {
        console.warn('Unable to load institute admin auth context', err);
        router.replace('/(auth)/login');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [router, setAuth]);

  if (loading) {
    return (
      <View style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return <Slot />;
}
