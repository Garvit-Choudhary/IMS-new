// app/teacher/attendance.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import { TeacherService } from "../../services/teacher";
import dayjs from "dayjs";

const STATUS_SEQUENCE = ["present", "absent", "late"];

export default function AttendanceScreen() {
  const { classId } = useLocalSearchParams<{ classId: string }>();

  const [loading, setLoading] = useState(true);
  const [students, setStudents] = useState<any[]>([]);
  const [records, setRecords] = useState<Record<string, string>>({});
  const [date, setDate] = useState(dayjs().format("YYYY-MM-DD"));

  // ------------------------------
  // Load student list
  // ------------------------------
  const loadStudents = async () => {
    try {
      const res = await TeacherService.classStudents(classId);
      setStudents(res.students || []);

      // initialize all as present
      const initial: Record<string, string> = {};
      (res.students || []).forEach((s: any) => {
        initial[s._id] = "present";
      });
      setRecords(initial);
    } catch (err: any) {
      Alert.alert("Error", err.message || "Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [classId]);

  // ------------------------------
  // Cycle attendance status
  // ------------------------------
  const toggleStatus = (id: string) => {
    setRecords((prev) => {
      const current = prev[id] || "present";
      const next =
        STATUS_SEQUENCE[(STATUS_SEQUENCE.indexOf(current) + 1) % STATUS_SEQUENCE.length];
      return { ...prev, [id]: next };
    });
  };

  // ------------------------------
  // Submit attendance
  // ------------------------------
  const submitAttendance = async () => {
    const payload = {
      date,
      records: Object.keys(records).map((studentId) => ({
        student_id: studentId,
        status: records[studentId],
      })),
    };

    Alert.alert(
      "Submit Attendance",
      "This will replace any existing attendance for this date. Continue?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Submit",
          onPress: async () => {
            try {
              await TeacherService.postAttendance(classId!, payload);
              Alert.alert("Success", "Attendance saved.");
            } catch (err: any) {
              Alert.alert("Error", err.message || "Failed to submit attendance");
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16 }}>
      {/* Date Display */}
      <Text style={{ fontSize: 20, fontWeight: "600", marginBottom: 16 }}>
        Date: {date}
      </Text>

      {/* List of Students */}
      <FlatList
        data={students}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => {
          const status = records[item._id];
          const color =
            status === "present"
              ? "#16a34a"
              : status === "absent"
              ? "#dc2626"
              : "#ca8a04";

          return (
            <TouchableOpacity
              onPress={() => toggleStatus(item._id)}
              style={{
                padding: 14,
                borderWidth: 1,
                borderColor: "#ddd",
                borderRadius: 10,
                marginBottom: 10,
                backgroundColor: "#fafafa",
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "500" }}>
                {item.name}
              </Text>
              <Text style={{ color: "#555" }}>
                Roll No: {item.roll_number || "—"}
              </Text>

              <Text style={{ marginTop: 8, fontWeight: "600", color }}>
                {status.toUpperCase()}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {/* Submit Button */}
      <TouchableOpacity
        onPress={submitAttendance}
        style={{
          marginTop: 20,
          padding: 16,
          backgroundColor: "#111827",
          borderRadius: 12,
        }}
      >
        <Text style={{ color: "white", textAlign: "center", fontSize: 18 }}>
          Submit Attendance
        </Text>
      </TouchableOpacity>
    </View>
  );
}
