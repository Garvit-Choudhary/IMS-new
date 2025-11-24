import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Platform,
} from "react-native";
import { Link, Slot, usePathname } from "expo-router";
import { MaterialIcons as Icon } from "@expo/vector-icons";

export default function TeacherNavLayout() {
  const pathname = usePathname();
  const activeTab = pathname.split("/").pop();

  const tabs = [
    { key: "dashboard", title: "Dashboard", icon: "dashboard" },
    { key: "attendance", title: "Attendance", icon: "fact-check" },
    { key: "homework", title: "Homework", icon: "edit" },
    { key: "reports", title: "Reports", icon: "bar-chart" },
  ];

  return (
    <SafeAreaView className="flex-1 bg-[#f6f6f8]">
      {/* Screen Content */}
      <View className="flex-1">
        <Slot />
      </View>

      {/* Bottom Navigation */}
      <View
        className={`flex-row justify-around items-center h-20 border-t border-gray-200 shadow-md
          ${Platform.OS === "ios" ? "bg-white/85" : "bg-white/95"} shadow-black/5`}
      >
        {tabs.map((tab) => (
          <Link key={tab.key} href={`/teacher/${tab.key}` as any} asChild>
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
