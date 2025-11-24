import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
} from "react-native";
import { Feather } from "@expo/vector-icons";
import Toast from "react-native-toast-message";

const DEMO_DATA = {
  profileImage: "https://api.dicebear.com/7.x/avataaars/svg?seed=Student",
  username: "Alex Johnson",
  summary: {
    attendance: 87,
    averageGrade: 85,
    completedHomework: 12,
    totalHomework: 15,
  },
  homeworks: [
    {
      id: 1,
      title: "Math Assignment - Chapter 5",
      subject: "Mathematics",
      dueIn: "Tomorrow",
      priority: "high",
    },
    {
      id: 2,
      title: "Science Lab Report",
      subject: "Physics",
      dueIn: "2 days",
      priority: "medium",
    },
    {
      id: 3,
      title: "History Essay - World War II",
      subject: "History",
      dueIn: "5 days",
      priority: "low",
    },
  ],
  announcements: [
    {
      id: 1,
      title: "Parent-Teacher Meeting",
      description:
        "Join us for the quarterly parent-teacher conference to discuss progress and events.",
      posted: "2 hours ago",
      type: "important",
    },
    {
      id: 2,
      title: "Winter Break Schedule",
      description:
        "School will be closed from Dec 20 to Jan 5. Classes resume on Jan 6.",
      posted: "1 day ago",
      type: "info",
    },
    {
      id: 3,
      title: "Science Fair Registration",
      description:
        "Register for the annual science fair by Nov 20. All students can participate!",
      posted: "3 days ago",
      type: "event",
    },
  ],
  upcomingClasses: [
    { subject: "Mathematics", time: "9:00 AM", room: "A-101" },
    { subject: "Physics", time: "10:30 AM", room: "B-205" },
    { subject: "English", time: "1:00 PM", room: "C-304" },
  ],
};

const StyledView = View;
const StyledText = Text;
export default function StudentDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [notifications, setNotifications] = useState(3);

  useEffect(() => {
    setTimeout(() => {
      setData(DEMO_DATA);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <StyledView className="flex-1 items-center justify-center bg-blue-50">
        <ActivityIndicator size="large" color="#3b82f6" />
        <StyledText className="text-gray-600 mt-3 font-medium">
          Loading Dashboard...
        </StyledText>
      </StyledView>
    );
  }

  const handleNotificationPress = () => {
    Toast.show({
      type: "info",
      text1: "New Announcements",
      text2: `${data.announcements.length} new announcements available.`,
    });
  };

  const attendance = data.summary.attendance;

  return (
    <StyledView className="flex-1 bg-blue-50">
      {/* Header */}
      <StyledView className="bg-white px-5 py-4 flex-row items-center justify-between">
        <StyledView className="flex-row items-center space-x-3">
          <Image
            source={{ uri: data.profileImage }}
            className="w-12 h-12 rounded-full border-2 border-blue-500"
          />
          <StyledView>
            <StyledText className="text-lg font-bold text-gray-800">
              Hello, {data.username}!
            </StyledText>
            <StyledText className="text-sm text-gray-500">Welcome back</StyledText>
          </StyledView>
        </StyledView>

        <TouchableOpacity
          className="relative p-2 rounded-full bg-gray-100"
          onPress={handleNotificationPress}
        >
          <Feather name="bell" size={22} color="#374151" />
          {notifications > 0 && (
            <StyledView className="absolute top-0 right-0 bg-red-500 w-4 h-4 rounded-full items-center justify-center">
              <StyledText className="text-white text-xs">{notifications}</StyledText>
            </StyledView>
          )}
        </TouchableOpacity>
      </StyledView>

      <ScrollView
        className="flex-1 px-4 pt-4"
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Cards */}
        <StyledView className="flex-row flex-wrap justify-between mb-4">
          <StatCard
            title="Attendance"
            value={`${data.summary.attendance}%`}
            icon="trending-up"
            color="bg-blue-100"
            iconColor="#2563eb"
          />
          <StatCard
            title="Avg Grade"
            value={`${data.summary.averageGrade}%`}
            icon="award"
            color="bg-purple-100"
            iconColor="#7c3aed"
          />
          <StatCard
            title="Homework Done"
            value={`${data.summary.completedHomework}/${data.summary.totalHomework}`}
            icon="book-open"
            color="bg-green-100"
            iconColor="#16a34a"
          />
          <StatCard
            title="Classes Today"
            value={data.upcomingClasses.length.toString()}
            icon="clock"
            color="bg-orange-100"
            iconColor="#ea580c"
          />
        </StyledView>

        {/* Attendance */}
        <StyledView className="bg-white rounded-2xl p-5 mb-4">
          <StyledText className="text-xl font-bold text-gray-800 mb-3">
            My Attendance
          </StyledText>
          <StyledText className="text-5xl font-extrabold text-blue-600 text-center">
            {attendance}%
          </StyledText>
          <StyledText className="text-center text-gray-600">
            Overall Attendance
          </StyledText>
          <TouchableOpacity className="bg-blue-50 py-3 mt-5 rounded-xl">
            <StyledText className="text-blue-600 text-center font-semibold">
              View Detailed Report
            </StyledText>
          </TouchableOpacity>
        </StyledView>

        {/* Upcoming Homework */}
        <StyledView className="bg-white rounded-2xl p-5 mb-4">
          <StyledView className="flex-row justify-between items-center mb-3">
            <StyledText className="text-xl font-bold text-gray-800">
              Upcoming Homework
            </StyledText>
            <TouchableOpacity>
              <StyledText className="text-blue-600 font-semibold">View All</StyledText>
            </TouchableOpacity>
          </StyledView>

          <FlatList
            data={data.homeworks}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <StyledView className="flex-row items-center justify-between bg-gray-50 p-4 mb-2 rounded-xl">
                <StyledView>
                  <StyledText className="font-semibold text-gray-800">
                    {item.title}
                  </StyledText>
                  <StyledText className="text-sm text-gray-500">{item.subject}</StyledText>
                  <StyledText className="text-xs text-gray-400 mt-1">
                    Due {item.dueIn}
                  </StyledText>
                </StyledView>
                <Feather name="chevron-right" size={20} color="#9ca3af" />
              </StyledView>
            )}
          />
        </StyledView>

        {/* Classes */}
        <StyledView className="bg-white rounded-2xl p-5 mb-4">
          <StyledText className="text-xl font-bold text-gray-800 mb-3">
            Today&apos;s Classes
          </StyledText>
          {data.upcomingClasses.map((cls: { subject: string; time: string; room: string }, idx: number) => (
            <StyledView
              key={idx}
              className="flex-row items-center justify-between p-3 mb-2 bg-blue-50 rounded-xl"
            >
              <StyledText className="font-semibold text-gray-800">{cls.subject}</StyledText>
              <StyledText className="text-sm text-gray-600">
                {cls.time} · Room {cls.room}
              </StyledText>
            </StyledView>
          ))}
        </StyledView>

        {/* Announcements */}
        <StyledView className="bg-white rounded-2xl p-5 mb-6">
          <StyledView className="flex-row justify-between items-center mb-3">
            <StyledText className="text-xl font-bold text-gray-800">
              Announcements
            </StyledText>
            <Feather name="bell" size={20} color="#9ca3af" />
          </StyledView>

          {data?.announcements?.map((a: {
            id: number;
            title: string;
            description: string;
            posted: string;
            type: string;
          }) => (
            <TouchableOpacity
              key={a.id}
              className="border border-gray-100 p-4 mb-2 rounded-xl"
              onPress={() =>
                Toast.show({
                  type: "info",
                  text1: a.title,
                  text2: a.description,
                })
              }
            >
              <StyledText className="font-semibold text-gray-800 mb-1">
                {a.title}
              </StyledText>
              <StyledText className="text-sm text-gray-600 mb-1">
                {a.description}
              </StyledText>
              <StyledText className="text-xs text-gray-400">{a.posted}</StyledText>
            </TouchableOpacity>
          ))}

        </StyledView>
      </ScrollView>

      <Toast />
    </StyledView>
  );
}

// Reusable Stat Card Component
const StatCard = ({
  title,
  value,
  icon,
  color,
  iconColor,
}: {
  title: string;
  value: string;
  icon: keyof typeof Feather.glyphMap;
  color: string;
  iconColor: string;
}) => (
  <StyledView
    className={`w-[48%] mb-3 rounded-2xl p-4 shadow-sm bg-white flex-row items-center justify-between`}
  >
    <StyledView className={`w-10 h-10 ${color} rounded-xl items-center justify-center`}>
      <Feather name={icon} size={18} color={iconColor} />
    </StyledView>
    <StyledView className="items-end">
      <StyledText className="text-2xl font-bold text-gray-800">{value}</StyledText>
      <StyledText className="text-sm text-gray-500">{title}</StyledText>
    </StyledView>
  </StyledView>
);
