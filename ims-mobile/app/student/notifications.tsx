import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useRouter } from "expo-router";

// Sample static data (replace with backend API later)
const NOTIFICATIONS = [
  {
    id: 1,
    title: "New Grade Posted",
    from: "Mr. Smith - History 101",
    message: "Your grade for the 'Midterm Essay' has been posted.",
    time: "5m ago",
    icon: "school",
    unread: true,
  },
  {
    id: 2,
    title: "New Message",
    from: "Sarah Adams",
    message:
      "'Are you available to study for the upcoming chemistry exam?'",
    time: "20m ago",
    icon: "person",
    unread: true,
  },
  {
    id: 3,
    title: "Assignment Reminder",
    from: "System Alert",
    message: "'History Presentation' is due tomorrow.",
    time: "1h ago",
    icon: "notifications-active",
    unread: false,
  },
  {
    id: 4,
    title: "Library Closure Announcement",
    from: "School Admin",
    message:
      "The library will be closed this Friday for maintenance.",
    time: "Yesterday",
    icon: "campaign",
    unread: false,
  },
  {
    id: 5,
    title: "App Update Available",
    from: "System Update",
    message:
      "A new version with performance improvements is available.",
    time: "2 days ago",
    icon: "system-update",
    unread: false,
  },
];

export default function StudentNotifications() {
  const router = useRouter();
  const [tab, setTab] = useState<"all" | "unread">("all");

  const filteredList =
    tab === "all"
      ? NOTIFICATIONS
      : NOTIFICATIONS.filter((n) => n.unread);

  return (
    <View className="flex-1 bg-[#f6f6f8]">
      {/* HEADER */}
      <View className="flex-row items-center justify-between px-4 py-4 bg-[#f6f6f8]/80 backdrop-blur-sm">
        <TouchableOpacity onPress={() => router.back()}>
          <Icon name="arrow-back" size={26} color="#0d121b" />
        </TouchableOpacity>

        <Text className="flex-1 text-center text-lg font-bold text-[#0d121b]">
          Notifications
        </Text>

        <TouchableOpacity>
          <Text className="text-[#135bec] font-semibold text-sm">
            Mark all as read
          </Text>
        </TouchableOpacity>
      </View>

      {/* TABS */}
      <View className="flex-row border-b border-gray-200 px-4">
        <TouchableOpacity
          onPress={() => setTab("all")}
          className={`flex items-center mr-8 border-b-[3px] pb-3 pt-4 ${
            tab === "all"
              ? "border-[#135bec]"
              : "border-transparent"
          }`}
        >
          <Text
            className={`text-sm font-bold ${
              tab === "all"
                ? "text-[#0d121b]"
                : "text-gray-500"
            }`}
          >
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab("unread")}
          className={`flex items-center border-b-[3px] pb-3 pt-4 ${
            tab === "unread"
              ? "border-[#135bec]"
              : "border-transparent"
          }`}
        >
          <Text
            className={`text-sm font-bold ${
              tab === "unread"
                ? "text-[#0d121b]"
                : "text-gray-500"
            }`}
          >
            Unread
          </Text>
        </TouchableOpacity>
      </View>

      {/* LIST */}
      <ScrollView className="flex-1 divide-y divide-gray-200">
        {filteredList.map((item) => (
          <View
            key={item.id}
            className={`flex-row justify-between px-4 py-3 ${
              item.unread
                ? "bg-[#135bec]/10"
                : "bg-[#f6f6f8]"
            }`}
          >
            <View className="flex-row flex-1 items-start gap-4">
              <View
                className={`size-12 rounded-lg items-center justify-center ${
                  item.unread
                    ? "bg-[#135bec]/20"
                    : "bg-gray-200"
                }`}
              >
                <Icon
                  name={item.icon}
                  size={22}
                  color={item.unread ? "#0d121b" : "#4b5563"}
                />
              </View>

              <View className="flex-1">
                <Text
                  className={`text-base font-medium ${
                    item.unread
                      ? "text-[#0d121b]"
                      : "text-[#0d121b]/90"
                  }`}
                >
                  {item.title}
                </Text>

                <Text className="text-sm text-gray-600">
                  {item.from}
                </Text>

                <Text className="text-sm text-gray-600">
                  {item.message}
                </Text>
              </View>
            </View>

            <View className="items-end justify-start gap-2">
              <Text className="text-sm text-gray-500">
                {item.time}
              </Text>

              {item.unread && (
                <View className="size-2.5 bg-[#135bec] rounded-full" />
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
