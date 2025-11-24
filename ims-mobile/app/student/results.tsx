import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import { useRouter } from "expo-router";

export default function StudentResults() {
  const router = useRouter();
  const [selected, setSelected] = useState("Spring 2024");
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const semesters = ["Fall 2023", "Spring 2024", "Overall"];

  const SUBJECTS = [
    {
      course: "CS101 - Intro to Programming (A-)",
      details: [
        { label: "Mid-Term Exam (30%)", score: "85/100" },
        { label: "Assignment 1 (20%)", score: "95/100" },
        { label: "Final Project (50%)", score: "92/100" },
      ],
    },
    {
      course: "MA203 - Linear Algebra (B+)",
      details: [
        { label: "Quiz 1 (15%)", score: "88/100" },
        { label: "Mid-Term Exam (40%)", score: "82/100" },
        { label: "Final Exam (45%)", score: "90/100" },
      ],
    },
    {
      course: "PH150 - Classical Mechanics (A)",
      details: [
        { label: "Lab Reports (25%)", score: "98/100" },
        { label: "Mid-Term Exam (35%)", score: "94/100" },
        { label: "Final Exam (40%)", score: "96/100" },
      ],
    },
    {
      course: "EN102 - Academic Writing (B)",
      details: [
        { label: "Essay 1 (25%)", score: "80/100" },
        { label: "Essay 2 (25%)", score: "85/100" },
        { label: "Portfolio (50%)", score: "84/100" },
      ],
    },
  ];

  return (
    <View className="flex-1 bg-[#f6f6f8]">
      {/* ░░ TOP BAR ░░ */}
      <View className="flex-row items-center justify-between px-4 py-4 bg-[#f6f6f8]">
        <TouchableOpacity onPress={() => router.back()}>
          <Icon name="arrow-back" size={26} color="#0d121b" />
        </TouchableOpacity>

        <Text className="flex-1 text-center text-lg font-bold text-[#0d121b]">
          My Results
        </Text>

        <View className="size-10" />
      </View>

      {/* ░░ SEMESTER TABS ░░ */}
      <View className="px-4 py-3">
        <View className="flex-row bg-[#e7ebf3] h-10 rounded-lg p-1">
          {semesters.map((sem) => (
            <TouchableOpacity
              key={sem}
              onPress={() => setSelected(sem)}
              className={`flex-1 items-center justify-center rounded-lg ${
                selected === sem ? "bg-white shadow-sm" : ""
              }`}
            >
              <Text
                className={`text-sm font-medium ${
                  selected === sem ? "text-[#0d121b]" : "text-[#4c669a]"
                }`}
              >
                {sem}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <ScrollView className="flex-1 pb-28">
        {/* ░░ GPA TREND CARD ░░ */}
        <View className="px-4">
          <View className="bg-white border border-[#cfd7e7] rounded-xl p-6">
            <Text className="text-base font-medium text-[#0d121b]">
              GPA Trend Over Time
            </Text>

            <Text className="text-[32px] font-bold mt-1 text-[#0d121b]">
              3.8
            </Text>

            <View className="flex-row mt-1 space-x-1">
              <Text className="text-[#4c669a]">Spring 2024</Text>
              <Text className="text-green-600 font-semibold">+0.2%</Text>
            </View>

            {/* GPA CHART (SVG) */}
            <View className="mt-4">
              <SvgChart />
            </View>

            {/* BOTTOM LABELS */}
            <View className="flex-row justify-around mt-4">
              <Text className="text-[#4c669a] text-xs font-bold">Fall '22</Text>
              <Text className="text-[#4c669a] text-xs font-bold">
                Spring '23
              </Text>
              <Text className="text-[#4c669a] text-xs font-bold">Fall '23</Text>
              <Text className="text-[#135bec] text-xs font-bold">
                Spring '24
              </Text>
            </View>
          </View>
        </View>

        {/* ░░ SUBJECT ACCORDIONS ░░ */}
        <View className="px-4 mt-3 space-y-3">
          {SUBJECTS.map((subject, index) => {
            const isOpen = openIndex === index;
            return (
              <View
                key={index}
                className="bg-white border border-[#cfd7e7] rounded-xl p-4"
              >
                {/* Header */}
                <TouchableOpacity
                  onPress={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex-row justify-between items-center"
                >
                  <Text className="text-base font-medium text-[#0d121b]">
                    {subject.course}
                  </Text>

                  <Icon
                    name="expand-more"
                    size={26}
                    color="#0d121b"
                    style={[
                      isOpen && { transform: [{ rotate: "180deg" }] },
                    ]}
                  />
                </TouchableOpacity>

                {/* Content */}
                {isOpen && (
                  <View className="mt-3 pt-3 border-t border-gray-200 space-y-2">
                    {subject.details.map((d, i) => (
                      <View
                        key={i}
                        className="flex-row justify-between"
                      >
                        <Text className="text-sm text-[#4c669a]">
                          {d.label}
                        </Text>
                        <Text className="font-medium text-[#0d121b]">
                          {d.score}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      </ScrollView>

      {/* ░░ DOWNLOAD TRANSCRIPT BUTTON ░░ */}
      <View className="absolute bottom-0 left-0 right-0 p-4">
        <TouchableOpacity className="bg-[#135bec] h-14 rounded-full flex-row items-center justify-center space-x-3 shadow-lg">
          <Icon name="download" size={24} color="#fff" />
          <Text className="text-white font-bold text-base">
            Download Transcript
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ░░ CHART COMPONENT (SVG) ░░ */
const SvgChart = () => (
  <View className="h-40 w-full">
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View className="w-[500px]">
        <svg
          width="100%"
          height="150"
          viewBox="-3 0 478 150"
          fill="none"
        >
          <defs>
            <linearGradient
              id="grad"
              x1="236"
              y1="1"
              x2="236"
              y2="149"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#135bec" stopOpacity="0.2" />
              <stop offset="1" stopColor="#135bec" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25V149H0V109Z"
            fill="url(#grad)"
          />
          <path
            d="M0 109C18.1538 109 18.1538 21 36.3077 21C54.4615 21 54.4615 41 72.6154 41C90.7692 41 90.7692 93 108.923 93C127.077 93 127.077 33 145.231 33C163.385 33 163.385 101 181.538 101C199.692 101 199.692 61 217.846 61C236 61 236 45 254.154 45C272.308 45 272.308 121 290.462 121C308.615 121 308.615 149 326.769 149C344.923 149 344.923 1 363.077 1C381.231 1 381.231 81 399.385 81C417.538 81 417.538 129 435.692 129C453.846 129 453.846 25 472 25"
            stroke="#135bec"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </View>
    </ScrollView>
  </View>
);
