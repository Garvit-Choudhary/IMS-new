import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useRouter } from "expo-router";

export default function StudentFees() {
  const router = useRouter();
  const [tab, setTab] = useState<"upcoming" | "history">("upcoming");

  // Static placeholder data — will be replaced with real API later
  const totalDue = {
    amount: 1250,
    dueDate: "25 Oct 2024",
  };

  const upcomingFees = [
    {
      id: 1,
      title: "Tuition Fee - Fall Semester",
      due: "25 Oct 2024",
      amount: 1100,
      icon: "school",
    },
    {
      id: 2,
      title: "Library Fine",
      due: "15 Nov 2024",
      amount: 50,
      icon: "menu-book",
    },
    {
      id: 3,
      title: "Lab Fee",
      due: "30 Nov 2024",
      amount: 100,
      icon: "biotech",
    },
  ];

  const historyFees = [
    {
      id: 1,
      title: "Spring Semester Fee",
      paidDate: "15 Mar 2024",
      amount: 1100,
      status: "Paid",
      icon: "receipt-long",
    },
  ];

  return (
    <ScrollView
      className="flex-1 bg-[#f6f6f8] px-4 pt-4 pb-28"
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View className="flex-row items-center justify-between mb-3">
        <TouchableOpacity onPress={() => router.back()}>
          <Icon name="arrow-back" size={26} color="#0d121b" />
        </TouchableOpacity>

        <Text className="text-lg font-bold text-[#0d121b] flex-1 text-center">
          Fees & Payments
        </Text>

        <View className="w-6" />
      </View>

      {/* TOTAL DUE CARD */}
      <View className="bg-white rounded-xl shadow-sm mb-6 overflow-hidden">
        <View className="p-5">
          <Text className="text-sm text-[#4c669a]">Total Amount Due</Text>

          <Text className="text-4xl font-bold text-[#0d121b] mt-1">
            ${totalDue.amount.toLocaleString()}
          </Text>

          <View className="flex-row items-center gap-1 mt-2">
            <Icon name="error-outline" size={18} color="#ff9500" />
            <Text className="text-sm font-medium text-[#ff9500]">
              Due by {totalDue.dueDate}
            </Text>
          </View>
        </View>

        <View className="border-t border-[#e7ebf3] p-4">
          <TouchableOpacity className="bg-[#135bec] rounded-lg h-12 justify-center items-center shadow-lg shadow-blue-500/30 mb-2">
            <Text className="text-white font-bold text-base">Pay Now</Text>
          </TouchableOpacity>

          <View className="flex-row items-center justify-center gap-2">
            <Icon name="lock" size={14} color="#4c669a" />
            <Text className="text-xs text-[#4c669a]">
              Secure Payment by Stripe
            </Text>
          </View>
        </View>
      </View>

      {/* TABS */}
      <View className="flex-row border border-[#e7ebf3] rounded-lg bg-white overflow-hidden mb-4">
        <TouchableOpacity
          onPress={() => setTab("upcoming")}
          className={`flex-1 h-12 items-center justify-center ${
            tab === "upcoming"
              ? "bg-white shadow-sm"
              : "bg-[#f6f6f8] text-[#4c669a]"
          }`}
        >
          <Text
            className={`font-medium ${
              tab === "upcoming" ? "text-[#0d121b]" : "text-[#4c669a]"
            }`}
          >
            Upcoming
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setTab("history")}
          className={`flex-1 h-12 items-center justify-center ${
            tab === "history"
              ? "bg-white shadow-sm"
              : "bg-[#f6f6f8] text-[#4c669a]"
          }`}
        >
          <Text
            className={`font-medium ${
              tab === "history" ? "text-[#0d121b]" : "text-[#4c669a]"
            }`}
          >
            History
          </Text>
        </TouchableOpacity>
      </View>

      {/* UPCOMING FEES LIST */}
      {tab === "upcoming" && (
        <View className="flex-col space-y-3 mb-6">
          {upcomingFees.map((item) => (
            <View
              key={item.id}
              className="flex-row items-center justify-between bg-white px-4 py-3 rounded-lg"
            >
              <View className="flex-row items-center gap-4">
                <View className="w-10 h-10 rounded-full bg-[#e7ebf3] items-center justify-center">
                  <Icon name={item.icon} size={22} color="#0d121b" />
                </View>

                <View>
                  <Text className="text-base font-medium text-[#0d121b]">
                    {item.title}
                  </Text>
                  <Text className="text-sm text-[#4c669a]">
                    Due: {item.due}
                  </Text>
                </View>
              </View>

              <Text className="text-base font-semibold text-[#0d121b]">
                ${item.amount.toFixed(2)}
              </Text>
            </View>
          ))}
        </View>
      )}

      {/* HISTORY FEES LIST */}
      {tab === "history" && (
        <View className="flex-col space-y-3 mb-6">
          {historyFees.map((item) => (
            <View
              key={item.id}
              className="flex-row items-center justify-between bg-white px-4 py-3 rounded-lg"
            >
              <View className="flex-row items-center gap-4">
                <View className="w-10 h-10 rounded-full bg-[#e7ebf3] items-center justify-center">
                  <Icon name={item.icon} size={22} color="#0d121b" />
                </View>

                <View>
                  <Text className="text-base font-medium text-[#0d121b]">
                    {item.title}
                  </Text>

                  <View className="flex-row items-center gap-2 mt-1">
                    <Text className="text-xs bg-green-100 px-2 py-0.5 rounded-full text-green-600 font-medium">
                      {item.status}
                    </Text>

                    <Text className="text-sm text-[#4c669a]">
                      {item.paidDate}
                    </Text>
                  </View>
                </View>
              </View>

              <View className="items-center">
                <Text className="text-base font-medium text-[#0d121b]">
                  ${item.amount.toFixed(2)}
                </Text>

                <TouchableOpacity>
                  <Icon name="download" size={22} color="#135bec" />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}
