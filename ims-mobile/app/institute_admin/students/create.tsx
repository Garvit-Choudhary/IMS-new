import { View, Text, TextInput, TouchableOpacity } from "react-native";

export default function CreateStudent() {
  return (
    <View className="flex-1 p-4">
      <Text className="text-xl font-bold mb-4">Create Student</Text>

      <TextInput placeholder="Full Name" className="border p-3 rounded mb-3" />
      <TextInput placeholder="Email" className="border p-3 rounded mb-3" />
      <TextInput placeholder="Password" secureTextEntry className="border p-3 rounded mb-3" />

      <TouchableOpacity className="bg-blue-600 p-3 rounded-lg">
        <Text className="text-white text-center font-semibold">Create</Text>
      </TouchableOpacity>
    </View>
  );
}
