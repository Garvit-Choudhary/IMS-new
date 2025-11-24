import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '@react-navigation/native';
import { instituteLogin } from '../../services/instituteAdmin';
import { useAuthStore } from '../../store/authStore';

export default function LoginScreen() {
  const router = useRouter();
  const setAuth = useAuthStore((s) => s.setAuth);

  const { colors } = useTheme(); // 👈 GET THE ACTIVE THEME COLORS

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email || !password) {
      return Alert.alert('Validation', 'Please enter email and password');
    }

    try {
      setLoading(true);

      const res = await instituteLogin({ email, password });
      const { token, role, userId, username } = res;

      if (!token) throw new Error('Invalid login response (no token)');

      await setAuth({
        token,
        role,
        userId: userId?.toString() ?? '',
        username: username ?? email,
      });

      if (role === 'teacher') {
        router.replace('/teacher/dashboard');
      } else {
        router.replace('/institute_admin/dashboard');
      }

    } catch (err: any) {
      Alert.alert('Login failed', err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: 'center', backgroundColor: colors.background }}>
      <Text style={{ fontSize: 28, marginBottom: 16, textAlign: 'center', color: colors.text }}>
        Sign in
      </Text>

      <TextInput
        placeholder="Email"
        placeholderTextColor={colors.text + '99'}
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        style={{
          borderWidth: 1,
          borderColor: colors.border,
          color: colors.text,
          padding: 12,
          borderRadius: 8,
          marginBottom: 12,
          backgroundColor: colors.card,
        }}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor={colors.text + '99'}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{
          borderWidth: 1,
          borderColor: colors.border,
          color: colors.text,
          padding: 12,
          borderRadius: 8,
          marginBottom: 16,
          backgroundColor: colors.card,
        }}
      />

      <TouchableOpacity
        onPress={submit}
        disabled={loading}
        style={{
          backgroundColor: colors.primary,
          padding: 14,
          borderRadius: 8,
        }}
      >
        {loading
          ? <ActivityIndicator color="#fff" />
          : <Text style={{ color: '#fff', textAlign: 'center'}}>Login</Text>}
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push('../institute_admin/reset-password')}
        style={{ marginTop: 12 }}
      >
        <Text style={{ textAlign: 'center', color: colors.primary }}>
          Forgot password?
        </Text>
      </TouchableOpacity>
    </View>
  );
}
