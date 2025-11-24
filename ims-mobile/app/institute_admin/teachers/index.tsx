// app/institute_admin/teachers/index.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import { getTeachers } from '../../../services/instituteAdmin';
import { useRouter } from 'expo-router';

export default function TeachersList() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const load = async () => {
    try {
      setRefreshing(true);
      const res = await getTeachers();
      // expect res.teachers or res.data
      setTeachers(res.teachers || res.data || []);
    } catch (err:any) {
      Alert.alert('Error', err.message || 'Failed to load teachers');
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <View style={{ flex:1, padding: 16 }}>
      <View style={{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', marginBottom: 12 }}>
        <Text style={{ fontSize:20 }}>Teachers</Text>
        <TouchableOpacity onPress={() => router.push('/institute_admin/teachers/create')}>
          <Text style={{ color: '#0ea5e9' }}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={teachers}
        keyExtractor={(t:any) => t._id ?? t.id ?? t.email}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load} />}
        renderItem={({ item }) => (
          <View style={{ padding:12, borderBottomWidth: 1, borderColor: '#eee' }}>
            <Text style={{ fontWeight:'600' }}>{item.name || item.email}</Text>
            <Text style={{ color:'#555' }}>{item.email} • {item.phone || '—'}</Text>
            <Text style={{ color:'#777' }}>{item.subject || ''} {item.qualification ? `• ${item.qualification}` : ''}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{ textAlign:'center', marginTop: 24, color:'#777' }}>No teachers yet</Text>}
      />
    </View>
  );
}
