import { View, Text, TouchableOpacity } from "react-native";

export default function StudentDetails() {
  return (
    <View className="flex-1 p-4">
      <Text className="text-xl font-bold mb-3">Student Details</Text>

      <Text className="text-lg font-semibold">Aarav Sharma</Text>
      <Text className="text-gray-600">Email: aarav@example.com</Text>

      <TouchableOpacity className="bg-red-500 p-3 rounded-lg mt-4">
        <Text className="text-white text-center font-semibold">Delete</Text>
      </TouchableOpacity>
    </View>
  );
}
