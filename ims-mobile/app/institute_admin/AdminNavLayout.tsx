import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from "react-native";
import { usePathname, Link, Slot } from "expo-router";
import { MaterialIcons as Icon } from "@expo/vector-icons";

export default function AdminNavLayout() {
  const pathname = usePathname();
  const activeTab = pathname.split("/").pop();

  const tabs = [
    { key: "dashboard", title: "Dashboard", icon: "dashboard" },
    { key: "teachers", title: "Teachers", icon: "groups" },
    { key: "students", title: "Students", icon: "school" },
    { key: "profile", title: "Profile", icon: "person" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#f6f6f8]">
      {/* Screen content */}
      <View className="flex-1">
        <Slot />
      </View>

      {/* Bottom Navigation */}
      <View
        className={`flex-row justify-around items-center h-20 border-t border-gray-200 shadow-md
          ${Platform.OS === "ios" ? "bg-white/85" : "bg-white/95"} shadow-black/5`}
      >
        {tabs.map((tab) => (
          <Link key={tab.key} href={`/institute_admin/${tab.key}` as any} asChild>
            <TouchableOpacity className="flex-1 items-center justify-center">
              <Icon
                name={tab.icon as any}
                size={24}
                color={activeTab === tab.key ? "#135bec" : "#6b7280"}
              />
              <Text
                className={`text-[12px] font-medium mt-[2px] ${
                  activeTab === tab.key ? "text-[#135bec]" : "text-gray-500"
                }`}
              >
                {tab.title}
              </Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </SafeAreaView>
  );
}
