// app/institute_admin/teachers/create.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { createTeacher } from '../../../services/instituteAdmin';
import { useRouter } from 'expo-router';

export default function CreateTeacher() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [qualification, setQualification] = useState('');
  const [experience, setExperience] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!name || !email) return Alert.alert('Validation', 'Name and email are required');
    try {
      setLoading(true);
      const payload = {
        name,
        email,
        phone,
        subject,
        qualification,
        experience_years: experience,
        require_password_reset: true, // per your choice (B: send reset code)
      };
      await createTeacher(payload);
      Alert.alert('Success', 'Teacher created. A reset code will be sent to their email.');
      router.replace('/institute_admin/teachers');
    } catch (err:any) {
      Alert.alert('Error', err.message || 'Failed to create teacher');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <Text style={{ fontSize: 20, marginBottom: 12 }}>Create Teacher</Text>

      <TextInput placeholder="Full name" value={name} onChangeText={setName}
        style={{ borderWidth:1, padding:12, borderRadius:8, marginBottom:10 }} />
      <TextInput placeholder="Email" value={email} autoCapitalize="none" onChangeText={setEmail}
        style={{ borderWidth:1, padding:12, borderRadius:8, marginBottom:10 }} />
      <TextInput placeholder="Phone" value={phone} onChangeText={setPhone}
        style={{ borderWidth:1, padding:12, borderRadius:8, marginBottom:10 }} />
      <TextInput placeholder="Subject" value={subject} onChangeText={setSubject}
        style={{ borderWidth:1, padding:12, borderRadius:8, marginBottom:10 }} />
      <TextInput placeholder="Qualification" value={qualification} onChangeText={setQualification}
        style={{ borderWidth:1, padding:12, borderRadius:8, marginBottom:10 }} />
      <TextInput placeholder="Experience (years)" value={experience} onChangeText={setExperience}
        style={{ borderWidth:1, padding:12, borderRadius:8, marginBottom:16 }} keyboardType="numeric" />

      <TouchableOpacity onPress={submit} disabled={loading} style={{ backgroundColor:'#111827', padding:14, borderRadius:8 }}>
        <Text style={{ color:'#fff', textAlign:'center' }}>{loading ? 'Creating...' : 'Create Teacher'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
