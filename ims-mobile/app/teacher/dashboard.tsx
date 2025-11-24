// app/teacher/dashboard.tsx
import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { TeacherService } from "../../services/teacher";
import { useRouter } from "expo-router";

export default function TeacherDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [teacher, setTeacher] = useState<any>(null);
  const [classes, setClasses] = useState<any[]>([]);

  const loadData = async () => {
    try {
      const profile = await TeacherService.me();
      const classData = await TeacherService.classInstances();

      setTeacher(profile.teacher);
      setClasses(classData.classinstances || []);
    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "600", marginBottom: 6 }}>
        Welcome, {teacher?.name}
      </Text>

      <Text style={{ color: "#555", marginBottom: 20 }}>
        {teacher?.subject ? `Subject: ${teacher.subject}` : ""}
      </Text>

      <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 12 }}>
        Your Classes
      </Text>

      {classes.length === 0 && (
        <Text style={{ color: "#777", marginTop: 12 }}>No classes assigned.</Text>
      )}

      {classes.map((cls: any) => (
        <TouchableOpacity
          key={cls._id}
          onPress={() => router.push(`/teacher/classes/${cls._id}`)}
          style={{
            padding: 16,
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 10,
            marginBottom: 12,
            backgroundColor: "#fafafa",
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "500" }}>
            {cls.subject} • {cls.grade}{cls.section}
          </Text>
          <Text style={{ color: "#666", marginTop: 4 }}>
            Students: {cls.students?.length ?? 0}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
