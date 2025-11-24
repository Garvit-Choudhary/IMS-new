// app/teacher/classes/[id].tsx
import React, { useEffect, useState } from "react";
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { TeacherService } from "../../../services/teacher";

export default function ClassDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>(); // classId
  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState<any[]>([]);

  const loadStudents = async () => {
    try {
      const res = await TeacherService.classStudents(id);
      setStudents(res.students || []);
    } catch (err: any) {
      console.log("Error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [id]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "600", marginBottom: 16 }}>
        Students
      </Text>

      <FlatList
        data={students}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View
            style={{
              padding: 14,
              backgroundColor: "#f9f9f9",
              marginBottom: 10,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "#eee",
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "500" }}>
              {item.name}
            </Text>
            <Text style={{ color: "#666" }}>
              Roll No: {item.roll_number || "—"}
            </Text>
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ textAlign: "center", marginTop: 20, color: "#777" }}>
            No students found.
          </Text>
        }
      />

      <TouchableOpacity
        onPress={() => router.push(`/teacher/attendance?classId=${id}`)}
        style={{
          marginTop: 20,
          padding: 16,
          backgroundColor: "#111827",
          borderRadius: 10,
        }}
      >
        <Text style={{ color: "white", textAlign: "center", fontSize: 17 }}>
          Take Attendance
        </Text>
      </TouchableOpacity>
    </View>
  );
}
