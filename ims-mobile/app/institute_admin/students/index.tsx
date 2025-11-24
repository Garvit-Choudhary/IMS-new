import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { Link } from "expo-router";

export default function StudentList() {
  return (
    <ScrollView className="flex-1 p-4">
      <Text className="text-2xl font-semibold mb-4">Students</Text>

      <Link href={"/institute_admin/students/create" as any} asChild>
        <TouchableOpacity className="bg-blue-600 p-3 rounded-lg mb-4">
          <Text className="text-white font-semibold text-center">Add Student</Text>
        </TouchableOpacity>
      </Link>

      {["Aarav", "Priya"].map((s, i) => (
        <Link key={i} href={`/institute_admin/students/${i + 1}` as any} asChild>
          <TouchableOpacity className="bg-white p-4 rounded-xl mb-2 shadow">
            <Text className="text-lg font-medium">{s}</Text>
            <Text className="text-gray-500 text-sm">Tap to view</Text>
          </TouchableOpacity>
        </Link>
      ))}
    </ScrollView>
  );
}
